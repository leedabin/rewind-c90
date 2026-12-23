/** 데키의 움직임과 함정의 시간표. 전부 순수 함수라 자동 풀이(tools/solve.ts)가 그대로 쓴다. */
import { K, PH, PW, T } from './constants.ts';
import type { Body, Box, Ent, Input, MoveEnv, MoveHooks, World } from './types.ts';

export const hit = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const bodyBox = (p: { x: number; y: number }): Box => ({ x: p.x - PW / 2, y: p.y, w: PW, h: PH });

const isSolid = (t: number, p: Body) => t === T.SOLID || t === T.CONV_L || t === T.CONV_R || (t === T.NOISE && !(p.dashT > 0 || p.inNoise));

export const newBody = (x: number, y: number): Body => ({
  x,
  y,
  vx: 0,
  vy: 0,
  face: 1,
  ground: true,
  coy: 0,
  buf: 0,
  dashT: 0,
  dashCd: 0,
  dashDir: 1,
  airDash: true,
  djump: true,
  spinT: 0,
  spinCd: 0,
  inNoise: false,
  conv: 0,
  on: null,
  oneway: false,
  jumping: false,
  drop: 0,
});

export function overlapTiles(W: World, x: number, y: number, p: Body) {
  const x0 = Math.floor(x - PW / 2 + 1e-4),
    x1 = Math.floor(x + PW / 2 - 1e-4);
  const y0 = Math.floor(y + 1e-4),
    y1 = Math.floor(y + PH - 1e-4);
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (isSolid(W.at(i, j), p)) return true;
  return false;
}
export function overlapEnts(sol: Ent[], x: number, y: number): Ent | null {
  const b = { x: x - PW / 2 + 1e-4, y: y + 1e-4, w: PW - 2e-4, h: PH - 2e-4 };
  for (const s of sol) if (hit(b, s)) return s;
  return null;
}

export function movePlayer(env: MoveEnv, p: Body, inp: Input, dt: number, hk?: MoveHooks | null) {
  const W = env.W;
  const gz = W.roomAt(p.x, p.y + 0.5)?.gravity ?? 1;
  const dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
  p.dashCd -= dt;
  p.spinCd -= dt;
  p.buf = inp.jumpP ? K.buffer : p.buf - dt;

  if (p.spinT > 0) {
    p.spinT -= dt;
    if (p.spinT <= 0) p.spinCd = K.spinCd;
  }
  if (inp.spinP && p.spinT <= 0 && p.spinCd <= 0) {
    p.spinT = K.spinT;
    hk?.ev?.('spin');
    if (!p.ground && p.vy < -4) p.vy = -4;
  }
  if (dir && p.dashT <= 0) p.face = dir;

  // 발판에 얹혀 이동
  if (p.on && p.ground) {
    const nx = p.x + (p.on.dx || 0),
      ny = p.y + (p.on.dy || 0);
    if (!overlapTiles(W, nx, p.y, p)) p.x = nx;
    if (!overlapTiles(W, p.x, ny, p)) p.y = ny;
  }
  if (inp.dashP && env.abil.dash && p.dashT <= 0 && p.dashCd <= 0 && (p.ground || p.airDash)) {
    p.dashT = K.dashT;
    p.dashCd = K.dashT + K.dashCd;
    if (!p.ground) p.airDash = false;
    p.dashDir = dir || p.face;
    p.face = p.dashDir;
    hk?.ev?.('dash');
  }
  if (p.dashT > 0) {
    p.dashT -= dt;
    p.vx = p.dashDir * (p.dashT <= 0 ? K.run : K.dash);
    p.vy = 0;
  } else if (p.inNoise) {
    p.vx = p.dashDir * K.dash;
    p.vy = 0;
  } else {
    const a = p.ground ? (dir ? K.acc : K.fric) : dir ? K.airAcc : K.airFric;
    const tv = dir * K.run * (env.mod?.run ?? 1);
    p.vx += clamp(tv - p.vx, -a * dt, a * dt);
    const g = (p.vy > 0 ? (p.jumping && !inp.jump ? K.gCut : K.gUp) : K.gDown) * gz;
    p.vy = Math.max(p.vy - g * dt, -K.maxFall * (gz < 1 ? 0.6 : 1));
  }
  if (p.buf > 0 && p.dashT <= K.dashT * 0.5) {
    if (p.ground || p.coy > 0) {
      if (inp.d && p.oneway) {
        p.drop = 0.16;
      } else {
        p.vy = K.jump;
        p.jumping = true;
        hk?.ev?.('jump');
      }
      p.buf = p.coy = p.dashT = 0;
      p.ground = false;
      p.on = null;
    } else if (env.abil.dbl && p.djump) {
      p.vy = K.djump;
      p.jumping = true;
      p.djump = false;
      p.buf = p.dashT = 0;
      hk?.ev?.('djump');
    }
  }
  p.drop -= dt;
  p.coy -= dt;

  moveX(env, p, dt, hk);
  moveY(env, p, inp, dt, hk);
}

function moveX(env: MoveEnv, p: Body, dt: number, hk?: MoveHooks | null) {
  const W = env.W;
  const dx = (p.vx + (p.ground ? p.conv : 0)) * dt;
  let nx = p.x + dx;
  if (overlapTiles(W, nx, p.y, p)) {
    // 낮은 턱은 걸음을 막지 않는다
    if (p.ground || Math.abs(p.vy) < 3 || p.dashT > 0)
      for (const up of [0.12, 0.25, 0.38])
        if (!overlapTiles(W, nx, p.y + up, p) && !overlapTiles(W, p.x, p.y + up, p)) {
          p.y += up;
          break;
        }
    if (overlapTiles(W, nx, p.y, p)) {
      nx = dx > 0 ? Math.floor(nx + PW / 2) - PW / 2 - 1e-3 : Math.ceil(nx - PW / 2) + PW / 2 + 1e-3;
      if (Math.abs(nx - p.x) > Math.abs(dx) + 0.02) nx = p.x;
      p.vx = 0;
      if (p.dashT > 0) p.dashT = 0;
    }
  }
  const s = overlapEnts(env.sol, nx, p.y);
  if (s && !overlapEnts([s], p.x, p.y)) {
    if (p.dashT > 0) hk?.ram?.(s);
    nx = p.x;
    p.vx = 0;
  }
  p.x = nx;
  p.inNoise = false;
  const x0 = Math.floor(p.x - PW / 2),
    x1 = Math.floor(p.x + PW / 2);
  const y0 = Math.floor(p.y + 0.01),
    y1 = Math.floor(p.y + PH - 0.01);
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (W.at(i, j) === T.NOISE) p.inNoise = true;
}

function moveY(env: MoveEnv, p: Body, inp: Input, dt: number, hk?: MoveHooks | null) {
  const W = env.W;
  const wasG = p.ground,
    pv = p.vy,
    oldOn = p.on;
  let ny = p.y + p.vy * dt;
  p.ground = p.oneway = false;
  p.on = null;
  p.conv = 0;

  if (p.vy <= 0) {
    let top = -1,
      src: Ent | null = null,
      ow = false;
    if (overlapTiles(W, p.x, ny, p) && !overlapTiles(W, p.x, p.y, p)) top = Math.floor(ny + 1e-4) + 1;
    if (p.drop <= 0) {
      const j = Math.floor(ny + 1e-4);
      if (ny <= j + 1 && p.y >= j + 1 - 1e-3)
        for (const xx of [p.x - PW / 2 + 0.02, p.x, p.x + PW / 2 - 0.02])
          if (W.at(xx, j) === T.ONEWAY && j + 1 > top) {
            top = j + 1;
            ow = true;
          }
      for (const q of env.plats) {
        const qt = q.y + q.h;
        const inX = p.x + PW / 2 > q.x && p.x - PW / 2 < q.x + q.w;
        if (inX && p.y >= qt - 0.12 - Math.max(0, q.dy) - (oldOn === q ? 0.3 : 0) && ny <= qt + 0.02 && qt > top) {
          top = qt;
          src = q;
          ow = true;
        }
      }
    }
    const s = overlapEnts(env.sol, p.x, ny);
    if (s && !overlapEnts([s], p.x, p.y) && s.y + s.h > top) {
      top = s.y + s.h;
      src = s;
      ow = false;
    }
    if (top >= 0) {
      ny = top;
      let b = 0;
      const bouncy = src?.type === 'bounce' || src?.type === 'bouncepad';
      if (src?.stomp && (pv < -3 || bouncy)) b = hk?.stomp ? hk.stomp(src, inp) : bouncy ? K.bounce : inp.jump ? K.stompHi : K.stomp;
      if (b) {
        p.vy = b;
        p.jumping = false;
        p.airDash = p.djump = true;
      } else {
        p.vy = 0;
        p.ground = p.airDash = p.djump = true;
        p.coy = K.coyote;
        p.jumping = false;
        p.oneway = ow;
        if (src) {
          p.on = src;
          hk?.land?.(src);
        } else {
          const c = W.at(p.x, ny - 0.5);
          p.conv = c === T.CONV_R ? K.conv : c === T.CONV_L ? -K.conv : 0;
        }
        if (!wasG) hk?.ev?.('land', { v: -pv });
      }
    }
  } else {
    let blocked = overlapTiles(W, p.x, ny, p);
    // 모서리에 머리가 살짝 걸리면 옆으로 비켜 준다
    if (blocked)
      for (const n of [0.1, -0.1, 0.2, -0.2, 0.32, -0.32])
        if (!overlapTiles(W, p.x + n, ny, p)) {
          p.x += n;
          blocked = false;
          break;
        }
    if (blocked) {
      ny = Math.floor(ny + PH) - PH - 1e-3;
      if (ny < p.y) ny = p.y;
      p.vy = 0;
    }
    const s = overlapEnts(env.sol, p.x, ny);
    if (s && !overlapEnts([s], p.x, p.y)) {
      hk?.head?.(s);
      ny = p.y;
      p.vy = Math.min(p.vy, 0);
    }
  }
  p.y = ny;
}

/** 가시 판정. 조금 너그럽다. */
export function hazardTile(W: World, p: { x: number; y: number }) {
  for (const xx of [p.x - PW / 2 + 0.12, p.x, p.x + PW / 2 - 0.12]) {
    if (W.at(xx, p.y + 0.05) === T.SPIKE_U && p.y % 1 < 0.62) return true;
    if (W.at(xx, p.y + PH - 0.05) === T.SPIKE_D && (p.y + PH) % 1 > 0.4) return true;
  }
  return false;
}

export const laserOn = (e: Ent, t: number) => (t + e.ph) % (e.on + e.off) < e.on;
export const laserWarn = (e: Ent, t: number) => (t + e.ph) % (e.on + e.off) > e.on + e.off - 0.35;
/** 1이면 바닥까지 내려온 상태 */
export function pressY(e: Ent, t: number) {
  const k = ((t + e.ph) % e.per) / e.per;
  return k < 0.12 ? k / 0.12 : k < 0.34 ? 1 : k < 0.72 ? 1 - (k - 0.34) / 0.38 : 0;
}
export function pressBox(e: Ent, t: number): Box {
  const h = 0.8 + (e.h - 0.8) * pressY(e, t);
  return { x: e.x + 0.1, y: e.y + e.h - h, w: e.w - 0.2, h };
}
export function moverPos(e: { x: number; y: number; x2: number; y2: number; per: number }, t: number): [number, number] {
  const k = (1 - Math.cos((t / e.per) * Math.PI * 2)) / 2;
  return [e.x + (e.x2 - e.x) * k, e.y + (e.y2 - e.y) * k];
}
