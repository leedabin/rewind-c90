/** 보스: 소거 헤드 NULL. 전투장은 방 안의 x1~x2 구간이다. */
import { clamp, hit } from '../../engine/physics.ts';
import { all } from '../../things/thing.ts';
import type { Sim } from '../../engine/sim.ts';
import type { Box, Ent } from '../../engine/types.ts';

const SEQ = [
  ['slam', 'orbs', 'slam', 'beam'],
  ['orbs', 'slam', 'slam', 'beam', 'bombs'],
  ['slam', 'slam', 'beam', 'orbs', 'slam', 'bombs'],
];

export const BOSS_TEXT = {
  name: 'NULL',
  def: '모든 녹음을 지우는 소거 헤드',
  weak: ['spin', 'jump'],
  desc: '바닥을 내리친 직후 눈이 초록색이 된다. 그때가 기회다.',
  more: '부품 번호를 닦아 내자 글자가 나왔다. “재생 헤드, 1호기.” 지우는 기계가 되기 전에는 듣는 기계였다.',
  need: 1,
};

/** beam: 빔이 나오는 자리(k가 0이면 겨누는 중), waves: 바닥을 타고 가는 충격파, bombs: 떨어뜨린 배터리 */
export interface BossState {
  on: boolean;
  hp: number;
  max: number;
  mode: string;
  mt: number;
  seq: number;
  phase: number;
  k: number;
  beam: { x: number; k: number } | null;
  waves: { x: number; d: number }[];
  bombs: { x: number; y: number; vy: number; dead: boolean; fuse: number; ref?: 1 }[];
}
export type Boss = Ent & BossState & { x1: number; x2: number };

export function resetBoss(sim: Sim) {
  const b = sim.boss;
  Object.assign(b, {
    on: false,
    hp: 24,
    max: 24,
    x: b.x0,
    y: b.y0,
    mode: 'sleep',
    mt: 0,
    seq: 0,
    phase: 0,
    k: 0,
    beam: null,
    waves: [],
    bombs: [],
    dead: sim.save.done,
    flash: 0,
  });
}
export function hitBoss(sim: Sim, n: number) {
  const b = sim.boss;
  if (b.flash > 0 || b.dead || !b.on) return;
  b.hp -= n + (sim.save.up.head ?? 0);
  b.flash = 0.28;
  sim.ev('bossHit', { x: b.x, y: b.y });
  sim.p.tape = Math.min(100, sim.p.tape + 5);
  sim.addFlow(6, 'boss');
  if (b.hp > 0) return;
  Object.assign(b, { dead: true, on: false, beam: null, waves: [] });
  sim.live = [];
  sim.shots = [];
  sim.save.done = true;
  sim.save.codex.boss = (sim.save.codex.boss ?? 0) + 1;
  for (const d of all(b.room, 'door')) d.closed = false;
  sim.ev('bossDead', { x: b.x, y: b.y });
  sim.p.state = 'cut';
  sim.p.st = 3.5;
}

export function stepBoss(sim: Sim, b: Boss, dt: number, body: Box, spin: Box | null, ghost: boolean) {
  const p = sim.p,
    R = b.room,
    L = R.x + b.x1,
    Rt = R.x + b.x2,
    mid = (L + Rt) / 2,
    F = R.y + 3;
  if (b.dead) return;
  if (!b.on) {
    if (p.x > L + 4 && p.x < Rt - 4 && p.ground && !ghost) {
      b.on = true;
      b.mode = 'intro';
      b.mt = 0;
      for (const d of all(R, 'door')) d.closed = true;
      sim.hist = [];
      sim.save.seen.boss = 1;
      sim.ev('bossStart');
    }
    return;
  }
  b.mt += dt;
  const ph = b.hp > 16 ? 0 : b.hp > 8 ? 1 : 2,
    sp = [1, 1.2, 1.4][ph];
  b.phase = ph;
  const go = (m: string) => {
    b.mode = m;
    b.mt = b.k = 0;
  };
  const fly = (x: number, y: number, v: number) => {
    b.x += (x - b.x) * Math.min(1, v * dt);
    b.y += (y - b.y) * Math.min(1, v * dt);
  };

  switch (b.mode) {
    case 'intro':
      fly(mid, F + 7, 2);
      if (b.mt > 2) go('idle');
      break;
    case 'idle':
      fly(clamp(p.x, L + 4, Rt - 4) + Math.sin(sim.t * 1.7) * 3, F + 7 + Math.sin(sim.t * 3) * 0.4, 1.6 * sp);
      if (b.mt > 1.1 / sp) {
        const m = SEQ[ph][b.seq++ % SEQ[ph].length];
        go(m);
        if (m === 'beam') b.dir = p.x > mid ? 1 : -1;
        if (m === 'beam' || m === 'slam') sim.ev('charge');
      }
      break;
    case 'slam': {
      const w = 0.75 / sp;
      if (b.mt < w) fly(clamp(p.x, L + 2, Rt - 2), F + 8, 7);
      else if (b.mt >= w + 0.16 && !b.k) {
        b.y -= 38 * dt;
        if (b.y <= F + 1.6) {
          b.y = F + 1.6;
          b.k = 1;
          b.mt = 10;
          b.waves.push({ x: b.x, d: 1 }, { x: b.x, d: -1 });
          sim.ev('slam', { x: b.x, y: F });
        }
      } else if (b.mt > 10 + 1.55 / Math.sqrt(sp)) go('idle');
      break;
    }
    case 'orbs': {
      fly(clamp(p.x, L + 8, Rt - 8) + Math.sin(sim.t * 1.2) * 6, F + 6.5, 2.5);
      const n = 3 + ph * 2,
        gap = 0.52 / sp;
      if (b.k < n && b.mt > 0.5 + b.k * gap) {
        b.k++;
        const d = Math.hypot(p.x - b.x, p.y + 0.6 - b.y) || 1;
        sim.shoot(b.x, b.y - 1, ((p.x - b.x) / d) * 8 * sp, ((p.y + 0.6 - b.y) / d) * 8 * sp);
      }
      if (b.mt > 0.5 + n * gap + 0.8) go('idle');
      break;
    }
    case 'beam': {
      const w = 0.95 / sp,
        dur = (Rt - L) / 11.2 / sp,
        sx = b.dir > 0 ? L + 1 : Rt - 1;
      if (b.mt < w) {
        fly(sx, F + 8, 8);
        b.beam = { x: b.x, k: 0 };
        break;
      }
      const k = (b.mt - w) / dur;
      b.x = sx + (Rt - L - 2) * b.dir * k;
      b.y = F + 8;
      b.beam = { x: b.x, k: 1 };
      if (!b.k) {
        b.k = 1;
        sim.ev('beam');
      }
      if (!ghost && Math.abs(p.x - b.x) < 0.8 && p.y < b.y) sim.hurt(b.x);
      if (k >= 1) {
        b.beam = null;
        go('idle');
      }
      break;
    }
    case 'bombs':
      fly(clamp(p.x, L + 4, Rt - 4), F + 7.5, 2.4);
      if (b.k < 2 + ph && b.mt > 0.4 + b.k * 0.55) {
        b.k++;
        b.bombs = b.bombs.filter(q => !q.dead);
        b.bombs.push({ x: b.x, y: b.y - 1, vy: 0, dead: false, fuse: 2.1 });
        sim.ev('dropBomb', { x: b.x, y: b.y });
      }
      if (b.mt > 2.6 + ph * 0.5) go('idle');
      break;
  }
  if (b.mode !== 'beam') b.beam = null;
  stepBombs(sim, b, dt, F, spin);
  for (const w of b.waves) {
    w.x += w.d * 9.5 * sp * dt;
    if (!ghost && Math.abs(w.x - p.x) < 0.5 && p.y < F + 0.75) sim.hurt(w.x);
  }
  b.waves = b.waves.filter(w => w.x > L && w.x < Rt);
  if (ghost || b.dead) return;

  const stuck = b.mode === 'slam' && b.k,
    bb = sim.bossBox();
  if (stuck && spin && hit(spin, bb)) hitBoss(sim, 2);
  else if (hit(bb, body)) {
    if (p.vy < -1 && p.y > b.y + 0.3) {
      sim.stompBounce(0.25);
      if (stuck) hitBoss(sim, 2);
    } else if (!stuck) sim.hurt(b.x);
  }
}

function stepBombs(sim: Sim, b: Boss, dt: number, F: number, spin: Box | null) {
  const p = sim.p;
  for (const c of b.bombs) {
    if (c.dead) continue;
    if (!c.ref) {
      c.vy -= 45 * dt;
      c.y = Math.max(F, c.y + c.vy * dt);
      if (c.y === F) c.vy = c.vy < -8 ? -c.vy * 0.35 : 0;
      const o = Math.ceil(c.fuse * 3);
      c.fuse -= dt;
      if (Math.ceil(c.fuse * 3) !== o) sim.ev('beep', { x: c.x, y: c.y, n: 2 });
      if (spin && Math.hypot(c.x - p.x, c.y - p.y) < 1.9) {
        c.ref = 1;
        sim.ev('deflect', { x: c.x, y: c.y });
      }
    } else {
      const d = Math.hypot(b.x - c.x, b.y - c.y) || 1;
      c.x += ((b.x - c.x) / d) * 20 * dt;
      c.y += ((b.y - c.y) / d) * 20 * dt;
      if (d < 1.8) {
        c.dead = true;
        sim.ev('boom', { x: c.x, y: c.y });
        hitBoss(sim, 3);
        continue;
      }
    }
    if (c.fuse <= 0) {
      c.dead = true;
      sim.ev('boom', { x: c.x, y: c.y + 0.4 });
      if (Math.hypot(p.x - c.x, p.y + 0.6 - c.y) < 2.2) sim.hurt(c.x);
    }
  }
}
