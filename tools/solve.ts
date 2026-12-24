/**
 * 방 하나 안에서 실제 물리로 움직여 보며 어디에 닿는지 찾는다. 적과 상자는 없는 셈 친다.
 * 발판마다 “여기서 뛰어 어디에 내릴 수 있는가”를 한 번씩만 훑으므로 방이 커도 끝까지 확인한다.
 */
import { K, PH, PW, T } from '../src/engine/constants.ts';
import { hazardTile, hit, hookNear, laserOn, moverPos, movePlayer, newBody, pressBox } from '../src/engine/physics.ts';
import { all, is } from '../src/things/thing.ts';
import type { Blink } from '../src/things/laser.ts';
import type { Route } from '../src/things/mover.ts';
import type { AbilityId, Body, Ent, Input, Room, World } from '../src/engine/types.ts';

export interface Target {
  id: string;
  test(p: Body): boolean;
  x: number;
  y: number;
}
interface Node {
  p: Body;
  t: number;
  prev: Node | null;
  act: Input | null;
}
export interface Result {
  hit: Map<string, Node>;
}
/** 발판에서 갈 수 있는 곳. 같은 방, 같은 능력이면 출발점이 달라도 다시 쓴다. */
export type Memo = Map<number, { feet: Set<number>; hits: Set<string> }>;
export type Abil = Partial<Record<AbilityId, 1>>;

const FRAMES = 6; // 한 번 정한 입력을 유지하는 프레임 수
const SPAN = 8; // 긴 바닥은 이 너비로 나눠 본다

/** 설 수 있는 자리에 발판 번호를 매긴다 */
function footholds(W: World, r: Room) {
  const id = new Map<number, number>(),
    solid = (t: number) => t === T.SOLID || t === T.CONV_L || t === T.CONV_R;
  let n = 0;
  for (let y = r.y - 3; y < r.y + r.H + 3; y++) {
    let run = 0;
    for (let x = r.x - 2; x < r.x + r.W + 2; x++) {
      const under = W.at(x, y - 1),
        ok = (solid(under) || under === T.ONEWAY) && !solid(W.at(x, y));
      if (!ok) {
        run = 0;
        continue;
      }
      if (run % SPAN === 0) n++;
      run++;
      id.set(y * W.W + x, n);
    }
  }
  return (p: Body) => (p.on ? undefined : id.get(Math.round(p.y) * W.W + Math.floor(p.x)));
}

export function explore(W: World, room: Room, from: [number, number], targets: Target[], abil: Abil, memo?: Memo): Result {
  const E = room.ents;
  const sol = E.filter(e => is(e, 'bounce') || is(e, 'bouncepad') || (is(e, 'door') && (e.after || (!e.open && !abil.rew))));
  for (const s of sol)
    if (!is(s, 'door')) {
      s.w = s.h = 1;
      s.stomp = true;
    }
  /** 오가는 것: 제자리(b)를 따로 적어 두고 시각마다 자리를 다시 잡는다 */
  const riding = <E extends Ent & Partial<Route>>(e: E, h = e.h) => ({
    ...e,
    h,
    dx: 0,
    dy: 0,
    b: { x: e.x0 ?? e.x, y: e.y0 ?? e.y, x2: e.x2!, y2: e.y2!, per: e.per! },
  });
  const movers = all(room, 'mover').map(e => riding(e, 0.5)),
    falls = all(room, 'fall').map(e => ({ ...e, h: 0.5, dx: 0, dy: 0 })),
    lasers = all(room, 'laser'),
    presses = all(room, 'press');
  // 테이프 다리는 팽팽할 때를 발판으로 둔다. 조이고 기다리는 것은 언제든 할 수 있다
  const straps = all(room, 'strap').map(e => ({ ...e, y: (e.y0 ?? e.y) - 0.3, h: 0.3, dx: 0, dy: 0 }));
  const hooks = abil.wire ? all(room, 'hook').map(e => riding(e)) : [],
    drips = abil.wire ? all(room, 'drip') : [],
    moving = [...movers, ...hooks.filter(h => h.per)];
  const env = { W, abil, sol, plats: [...movers, ...falls, ...straps], hooks },
    timed = moving.length + lasers.length + presses.length > 0;

  const acts: Input[] = [];
  for (const dir of [0, 1, -1]) for (const jump of [0, 1]) acts.push({ r: dir > 0, l: dir < 0, jump });
  if (abil.dash) for (const dir of [1, -1]) acts.push({ r: dir > 0, l: dir < 0, dashP: 1 });
  acts.push({ d: 1, jump: 1 });
  if (hooks.length) for (const dir of [1, -1]) acts.push({ r: dir > 0, l: dir < 0, spinP: 1 });

  const light = room.gravity < 1,
    found = new Map<string, Node>(),
    foot = footholds(W, room);
  // memo를 쓰면 발판마다 모든 목표를 기록해야 하므로 찾은 목표도 계속 본다
  let left = [...targets];
  const danger = (p: Body, t: number) => {
    if (hazardTile(W, p) || p.x < room.x + 0.4 || p.x > room.x + room.W - 0.4 || p.y < room.y - 2.6 || p.y > room.y + room.H - 0.6)
      return true;
    if (p.dashT > 0 || p.inNoise) return false;
    const b = { x: p.x - PW / 2, y: p.y, w: PW, h: PH };
    return (
      lasers.some(e => laserOn(e, t) && hit({ x: e.x + 0.36, y: e.y, w: 0.28, h: e.h }, b)) || presses.some(e => hit(pressBox(e, t), b))
    );
  };

  const soaked = (p: Body, t: number) =>
    p.dashT <= 0 &&
    drips.some(
      e =>
        (!e.on || laserOn(e as Ent & Blink, t)) &&
        hit({ x: e.x + 0.15, y: e.y, w: 0.7, h: e.h }, { x: p.x - PW / 2, y: p.y, w: PW, h: PH }),
    );

  /** 발판 번호 → 거기 내려선 상태들. 발판마다 한 번만 처리한다. */
  const seeds = new Map<number, Node[]>(),
    done = new Set<number>(),
    queue: number[] = [];
  const land = (f: number, s: Node) => {
    if (done.has(f)) return;
    const q = seeds.get(f);
    if (!q) {
      seeds.set(f, [s]);
      queue.push(f);
    } else if (q.length < 6) q.push(s);
  };
  land(-1, { p: { ...newBody(...from), ground: false }, t: 0, prev: null, act: null });

  while (queue.length && (memo || left.length)) {
    const home = queue.shift()!;
    done.add(home);
    const known = memo?.get(home);
    if (known) {
      const s0 = seeds.get(home)![0];
      for (const h of known.hits) if (!found.has(h)) found.set(h, s0);
      for (const f of known.feet) land(f, s0);
      seeds.delete(home);
      continue;
    }
    const note = { feet: new Set<number>(), hits: new Set<string>() },
      watch = memo ? targets : left;
    const seen = new Set<number>(),
      stack = seeds.get(home)!,
      t0 = Math.min(...stack.map(s => s.t)),
      base = stack[0].p.y;
    for (let i = 0; i < stack.length && (memo || left.length); i++) {
      const s = stack[i];
      if (s.t - t0 > (timed ? 9 : hooks.length ? 7 : 5)) continue;
      for (const A of acts)
        for (const press of A.jump ? [1, 0] : [0]) {
          const hung = !!s.p.hook,
            grounded = s.p.ground || s.p.coy > 0,
            canPress = grounded || hung || (abil.dbl && s.p.djump);
          if (A.jump && (press ? !canPress : grounded || !(s.p.vy > 0))) continue;
          if (A.d && !s.p.oneway) continue;
          if (hung && (A.dashP || (A.jump && !press))) continue;
          if (A.spinP && (hung || s.p.ground || s.p.spinT > 0 || s.p.spinCd > 0 || !hookNear(hooks, s.p))) continue;
          // 한참 떨어지는 동안에는 방향을 바꾸지 않는다. 아래 발판은 다른 길로도 닿는다
          if (
            !grounded &&
            !hung &&
            !s.p.on &&
            s.p.vy < -14 &&
            s.p.y < base - 5 &&
            !A.spinP &&
            (A.jump || A.dashP || A.l !== s.act?.l || A.r !== s.act?.r)
          )
            continue;
          if (A.dashP && (s.p.dashCd > 0 || (!s.p.ground && !s.p.airDash))) continue;
          const p = { ...s.p };
          let t = s.t,
            ok = true;
          // 서서 때를 기다릴 때는 길게 쉰다. 짧게 끊으면 같은 상태로 보여 걸러진다
          const wait = timed && s.p.ground && !A.r && !A.l && !A.jump && !A.dashP && Math.abs(s.p.vx) < 0.1;
          for (let k = 0; k < (wait ? 30 : FRAMES) && ok; k++) {
            t += 1 / 60;
            for (const m of moving) {
              const [x, y] = moverPos(m.b, t),
                [x0, y0] = moverPos(m.b, t - 1 / 60);
              m.dx = x - x0;
              m.dy = y - y0;
              m.x = x;
              m.y = y;
            }
            movePlayer(env, p, { ...A, jumpP: press && k === 0, dashP: A.dashP && k === 0, spinP: A.spinP && k === 0 }, 1 / 60, null);
            for (const q of watch)
              if (!note.hits.has(q.id) && q.test(p)) {
                note.hits.add(q.id);
                if (!found.has(q.id)) found.set(q.id, { p: { ...p }, t, prev: s, act: { ...A, jumpP: press } });
                left = left.filter(o => o !== q);
              }
            if (danger(p, t)) ok = false;
            else if (drips.length && soaked(p, t)) p.wet = K.wet;
            if (p.wet > 0) p.hook = null;
          }
          if (!ok) continue;
          const next: Node = { p, t, prev: s, act: { ...A, jumpP: press } };
          const f = p.ground ? foot(p) : undefined;
          if (f !== undefined && f !== home) {
            note.feet.add(f);
            land(f, next);
            continue;
          } // 다른 발판에 닿으면 그쪽 차례로 넘긴다
          const flags =
            +p.ground + 2 * +p.airDash + 4 * +p.djump + 8 * +(p.dashCd > 0) + 16 * +(p.on !== null) + 32 * +!!p.hook + 64 * +(p.wet > 0);
          // 약한 중력에서는 꼭대기 근처에서 천천히 움직인다. 촘촘히 나누지 않으면 다른 상태를 같은 것으로 본다
          const fy = light ? 4 : 1.5,
            fv = light ? 3 : 7;
          let key = Math.round((p.x - room.x + 4) * 1.5) * 512 + Math.round((p.y - room.y + 4) * fy);
          key = ((key * 8 + Math.round(p.vx / K.run) + 3) * 16 + Math.round(p.vy / fv) + 8) * 128 + flags;
          key = key * 12 + (timed ? Math.floor(t * (p.ground ? 2 : 1)) % 12 : 0);
          if (seen.has(key)) continue;
          seen.add(key);
          stack.push(next);
        }
    }
    seeds.delete(home);
    if (memo && home >= 0) memo.set(home, note);
  }
  return { hit: found };
}

export const pathOf = (n: Node | undefined) => {
  const out: Input[] = [];
  for (let q: Node | null | undefined = n; q?.act; q = q.prev) out.unshift(q.act);
  return out;
};

/**
 * from에서 goal까지 가장 빨리 가는 시간(초). limit 안에 못 가면 null.
 * 시한 장치를 되감기 없이 지나갈 수 있는지 볼 때 쓴다. run은 달리기 배율. 문은 열려 있는 셈 친다.
 */
export function quickest(
  W: World,
  room: Room,
  from: [number, number],
  goal: (p: Body) => boolean,
  limit: number,
  run = 1,
  abil: Abil = { rew: 1 },
) {
  const env = { W, abil, sol: [] as Ent[], plats: [] as Ent[], mod: { run } },
    seen = new Set<string>(),
    STEP = 3;
  let layer: Body[] = [{ ...newBody(...from) }];
  for (let f = 0; f < limit * 60; f += STEP) {
    const next: Body[] = [];
    for (const s of layer)
      for (const dir of [1, -1, 0])
        for (const jump of [1, 0]) {
          if (!jump && s.vy > 0) continue; // 일찍 떼면 더 늦게 오를 뿐이다
          const p = { ...s };
          for (let k = 0; k < STEP; k++) {
            movePlayer(env, p, { r: dir > 0, l: dir < 0, jump, jumpP: jump && s.vy <= 0 && k === 0 }, 1 / 60, null);
            if (goal(p)) return (f + k + 1) / 60;
          }
          if (hazardTile(W, p) || p.x < room.x + 0.4 || p.x > room.x + room.W - 0.4) continue;
          const key = [
            Math.round(p.x * 5),
            Math.round(p.y * 5),
            Math.round(p.vx / 2),
            Math.round(p.vy / 2),
            +p.ground,
            +(p.buf > 0),
            +(p.coy > 0),
          ].join();
          if (seen.has(key)) continue;
          seen.add(key);
          next.push(p);
        }
    layer = next;
  }
  return null;
}
