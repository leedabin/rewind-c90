/**
 * 방 하나 안에서 실제 물리로 움직여 보며 어디에 닿는지 찾는다. 적과 상자는 없는 셈 친다.
 * 발판마다 “여기서 뛰어 어디에 내릴 수 있는가”를 한 번씩만 풀어 쪽지(Note)로 남기고, 길은 쪽지를 이어서 찾는다.
 *
 * 방을 고쳐도 오래 걸리지 않게 하는 다섯 가지:
 * 1) 쪽지마다 몸이 지나간 범위와 그 안의 지형 지문을 함께 남긴다. 고친 곳이 범위 밖이면 다시 풀지 않는다 (tools/.cache)
 * 2) 약한 능력으로 찾은 길은 강한 능력에서도 길이다. 다시 찾지 않는다
 * 3) 찾던 것을 다 찾으면 멈춘다. 찾는 것에 가까운 발판부터 푼다
 * 4) 박자는 움직이는 장치 가까이에서만 따진다
 * 5) 일시정지는 확성기 가까이에서만 뜻이 있다. 소리에 닿지 않는 발판은 일시정지 없이 푼 쪽지를 그대로 쓴다
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { K, PH, PW, T } from '../src/engine/constants.ts';
import { hazardTile, hit, hookNear, laserOn, moverPos, movePlayer, newBody, pressBox } from '../src/engine/physics.ts';
import { thingOf } from '../src/things/index.ts';
import type { Blink } from '../src/things/laser.ts';
import type { Route } from '../src/things/mover.ts';
import type { Deck } from '../src/things/duo.ts';
import { crestAt, laneOf } from '../src/things/horn.ts';
import { all, is } from '../src/engine/find.ts';
import type { AbilityId, Body, Box, Ent, Input, MoveHooks, Room, World } from '../src/engine/types.ts';

export interface Target {
  id: string;
  test(p: Body): boolean;
  x: number;
  y: number;
}
export type Abil = Partial<Record<AbilityId, 1>>;
/** 움직임의 한 순간 */
interface Node {
  p: Body;
  t: number;
  act: Input | null;
  /** 더블 데크에서 도는 쪽 */
  side?: Deck;
}
/** 한 발판에서 할 수 있는 모든 것: 내려설 수 있는 발판(과 내려서는 순간), 닿는 것 */
interface Note {
  feet: Map<number, Node>;
  hits: Set<string>;
  /** 몸이 지나간 범위 */
  box: [x0: number, y0: number, x1: number, y1: number];
}
/** 한 줄로 이어진 바닥을 SPAN칸씩 자른 것, 또는 올라탈 수 있는 물건 하나(on) */
interface Foot {
  y: number;
  x0: number;
  x1: number;
  on?: string;
}

const FRAMES = 6; // 한 번 정한 입력을 유지하는 프레임 수
const SPAN = 8; // 긴 바닥은 이 너비로 나눠 본다
const CACHE = new URL('./.cache/', import.meta.url);

/** 숫자 열쇠를 넣기만 하는 집합. 수백만 개를 다루므로 Set보다 가벼운 것을 쓴다 */
class Seen {
  private a = new Float64Array(1 << 14).fill(-1);
  private n = 0;
  /** 처음 보는 것이면 true */
  add(k: number) {
    const m = this.a.length - 1;
    let i = (Math.imul(k | 0, 0x9e3779b1) ^ Math.imul((k / 4294967296) | 0, 0x85ebca6b)) >>> 0;
    i = (i ^ (i >>> 15)) & m;
    while (this.a[i] !== -1) {
      if (this.a[i] === k) return false;
      i = (i + 1) & m;
    }
    this.a[i] = k;
    if (++this.n * 2 > m) {
      const old = this.a;
      this.a = new Float64Array(old.length * 2).fill(-1);
      this.n = 0;
      for (const q of old) if (q !== -1) this.add(q);
    }
    return true;
  }
}
/** 펼침 연산자보다 몇 배 빠르다. 칸이 늘면 newBody와 함께 고친다 (cloned가 빠진 칸을 잡는다) */
const clone = (p: Body): Body => ({
  x: p.x,
  y: p.y,
  vx: p.vx,
  vy: p.vy,
  face: p.face,
  ground: p.ground,
  coy: p.coy,
  buf: p.buf,
  dashT: p.dashT,
  dashCd: p.dashCd,
  dashDir: p.dashDir,
  airDash: p.airDash,
  djump: p.djump,
  spinT: p.spinT,
  spinCd: p.spinCd,
  inNoise: p.inNoise,
  conv: p.conv,
  on: p.on,
  oneway: p.oneway,
  jumping: p.jumping,
  drop: p.drop,
  hook: p.hook,
  rope: p.rope,
  reel: p.reel,
  hookOff: p.hookOff,
  hookCd: p.hookCd,
  fling: p.fling,
  wet: p.wet,
});
if (Object.keys(clone(newBody(0, 0))).join() !== Object.keys(newBody(0, 0)).join()) throw new Error('solve.ts의 clone에 빠진 칸이 있다');

/**
 * 멈춘 소리의 발판. 언제든 원하는 순간에 멈출 수 있으므로, 옆으로 흐르는 길은 통째로 이어진 바닥으로,
 * 위아래로 흐르는 길은 끝에서부터 간격마다 놓인 계단으로 본다. 멈춰 있는 시간이 모자라지 않은지는 tests/rules.ts의 봇이 본다
 */
const lane = (e: Ent & { type: 'horn' } & Parameters<typeof laneOf>[0]) => {
  const { len, gap, cw, ux, uy } = laneOf(e);
  if (Math.abs(ux) > Math.abs(uy)) return [crestAt(e.id + '~', (e.x + e.x2) / 2, (e.y + e.y2) / 2, Math.abs(e.x2 - e.x) + cw)];
  return Array.from({ length: Math.ceil(len / gap) }, (_, i) => crestAt(`${e.id}~${i}`, e.x2 - ux * i * gap, e.y2 - uy * i * gap, cw));
};

export class RoomSolver {
  private W: World;
  private r: Room;
  private levels: Abil[];
  private targets: Target[];
  /** 자리 → 발판 번호 */
  private at = new Map<number, number>();
  /** 물건 이름 → 발판 번호 */
  private rides = new Map<string, number>();
  /** 0번은 비워 둔다 */
  private feet: Foot[] = [{ y: -99, x0: 0, x1: 0 }];
  /** 문에서 처음 떨어지는 순간의 쪽지 */
  private starts: Map<string, Note>[];
  private notes: Map<number, Note>[];
  private envs: ReturnType<RoomSolver['makeEnv']>[];
  /** 이 능력의 쪽지에 더해 읽을 수 있는, 더 약한 단계들 */
  private under: number[][];
  /** 새로 푼 발판과, 지난번 것을 그대로 쓴 발판 */
  fresh = 0;
  reused = 0;

  constructor(W: World, room: Room, targets: Target[], levels: Abil[]) {
    this.W = W;
    this.r = room;
    this.targets = targets;
    this.levels = levels;
    this.under = levels.map((a, i) => levels.flatMap((b, j) => (j !== i && Object.keys(b).every(k => k in a) ? [j] : [])));
    this.notes = levels.map(() => new Map());
    this.starts = levels.map(() => new Map());
    this.mapFeet();
    this.envs = levels.map(a => this.makeEnv(a));
    this.load();
  }

  // ---------------------------------------------------------------- 발판
  private mapFeet() {
    const { W, r } = this,
      solid = (t: number) => t === T.SOLID || t === T.CONV_L || t === T.CONV_R;
    for (let y = r.y - 3; y < r.y + r.H + 3; y++) {
      let run = 0;
      for (let x = r.x - 2; x < r.x + r.W + 2; x++) {
        const under = W.at(x, y - 1);
        if (!(solid(under) || under === T.ONEWAY) || solid(W.at(x, y))) {
          run = 0;
          continue;
        }
        if (W.at(x, y) !== W.at(x - 1, y)) run = 0; // 노이즈 벽은 발판을 둘로 가른다
        if (run++ % SPAN === 0) this.feet.push({ y, x0: x, x1: x });
        this.feet.at(-1)!.x1 = x + 1;
        this.at.set(y * W.W + x, this.feet.length - 1);
      }
    }
    for (const c of all(r, 'horn').flatMap(lane)) {
      this.feet.push({ y: c.y + c.h, x0: c.x, x1: c.x + c.w, on: c.id });
      this.rides.set(c.id, this.feet.length - 1);
    }
    for (const e of r.ents)
      if (['mover', 'fall', 'duo', 'strap', 'bounce', 'bouncepad', 'door'].includes(e.type)) {
        this.feet.push({ y: e.y, x0: e.x, x1: e.x + (e.w || 1), on: e.id });
        this.rides.set(e.id, this.feet.length - 1);
      }
  }
  private footOf(p: Body) {
    return p.on ? this.rides.get(p.on.id) : this.at.get(Math.round(p.y) * this.W.W + Math.floor(p.x));
  }

  // ---------------------------------------------------------------- 능력 단계마다의 물건
  private makeEnv(abil: Abil) {
    const { r, W } = this,
      sol = r.ents.filter(e => is(e, 'bounce') || is(e, 'bouncepad') || (is(e, 'door') && (e.after || (!e.open && !abil.rew))));
    for (const s of sol)
      if (!is(s, 'door')) {
        s.w = s.h = 1;
        s.stomp = s.bouncy = true;
      }
    /** 오가는 것: 제자리(b)를 따로 적어 두고 시각마다 자리를 다시 잡는다 */
    const riding = <E extends Ent & Partial<Route>>(e: E, h = e.h) => ({
      ...e,
      h,
      dx: 0,
      dy: 0,
      b: { x: e.x0 ?? e.x, y: e.y0 ?? e.y, x2: e.x2!, y2: e.y2!, per: e.per! },
      /** 프레임마다의 자리. 한 번 구한 것은 다시 쓴다 */
      path: [] as [number, number][],
    });
    const movers = all(r, 'mover').map(e => riding(e, 0.5)),
      falls = all(r, 'fall').map(e => ({ ...e, h: 0.5, dx: 0, dy: 0 })),
      duos = all(r, 'duo').map(e => ({ ...e, dx: 0, dy: 0 })),
      // 테이프 다리는 팽팽할 때를 발판으로 둔다. 조이고 기다리는 것은 언제든 할 수 있다
      straps = all(r, 'strap').map(e => ({ ...e, y: (e.y0 ?? e.y) - 0.3, h: 0.3, dx: 0, dy: 0 })),
      crests = abil.pause ? all(r, 'horn').flatMap(lane) : [],
      hooks = abil.wire ? all(r, 'hook').map(e => riding(e)) : [],
      acts: Input[] = [];
    for (const dir of [0, 1, -1]) for (const jump of [0, 1]) acts.push({ r: dir > 0, l: dir < 0, jump });
    if (abil.dash) for (const dir of [1, -1]) acts.push({ r: dir > 0, l: dir < 0, dashP: 1 });
    acts.push({ d: 1, jump: 1 });
    if (hooks.length) for (const dir of [1, -1]) acts.push({ r: dir > 0, l: dir < 0, spinP: 1 });
    return {
      abil,
      /** [입력, 처음 누르는 순간, 누르고 있는 동안] */
      acts: acts.flatMap(A =>
        (A.jump ? [1, 0] : [0]).map(press => ({ A, press, now: { ...A, jumpP: press }, held: { ...A, jumpP: 0, dashP: 0, spinP: 0 } })),
      ),
      moving: [...movers, ...hooks.filter(h => h.per)],
      drips: abil.wire ? all(r, 'drip') : [],
      hooks,
      crests,
      env: { W, abil, sol, plats: [...movers, ...falls, ...straps, ...crests, ...duos], hooks },
      /** 덱마다의 발판. 덱이 없는 방이면 비운다 */
      decks: duos.length ? ([0, 1] as const).map(k => [...movers, ...falls, ...straps, ...crests, ...duos.filter(e => e.k === k)]) : null,
    };
  }
  /** 이 물건이 움직이거나 닿는 범위 */
  private static span(e: Ent & Partial<Route>): [number, number, number, number] {
    const x2 = e.x2 ?? e.x,
      y2 = e.y2 ?? e.y;
    return [Math.min(e.x, x2), Math.min(e.y, y2), Math.max(e.x, x2) + (e.w || 1), Math.max(e.y, y2) + (e.h || 1)];
  }

  // ---------------------------------------------------------------- 발판 하나를 푼다
  private solve(lv: number, home: number, start: Node[]): Note {
    const { W, r } = this,
      { abil, acts, moving, drips, hooks, env, decks } = this.envs[lv],
      lasers = all(r, 'laser'),
      presses = all(r, 'press'),
      light = r.gravity < 1,
      note: Note = { feet: new Map(), hits: new Set(), box: [1e9, 1e9, -1e9, -1e9] },
      box = note.box,
      seen = new Seen(),
      // 제자리에서 한 번 구르면 덱이 바뀐다. 그래서 붙박이 발판에서는 어느 쪽으로도 시작할 수 있고, 덱 발판 위에서는 그 덱이 돌고 있다
      stack = decks
        ? start.flatMap(s => (s.p.on && is(s.p.on, 'duo') ? [{ ...s, side: s.p.on.k }] : [0 as const, 1 as const].map(side => ({ ...s, side }))))
        : start.slice(),
      t0 = Math.min(...stack.map(s => s.t)),
      base = stack[0].p.y,
      f0 = home > 0 ? this.feet[home] : { y: base, x0: stack[0].p.x, x1: stack[0].p.x };
    // 박자가 있는 것이 가까이 있을 때만 시각을 구별한다
    const timed = [...moving.map(m => ({ ...m, x: m.b.x, y: m.b.y })), ...lasers, ...presses].some(e => {
      const [x0, y0, x1, y1] = RoomSolver.span(e as Ent);
      return x0 < f0.x1 + 14 && x1 > f0.x0 - 14 && y0 < f0.y + 12 && y1 > f0.y - 12;
    });
    const limit = timed ? 9 : hooks.length ? 7 : 5,
      body: Box = { x: 0, y: 0, w: PW, h: PH },
      beam: Box = { x: 0, y: 0, w: 0.28, h: 0 };
    const danger = (p: Body, t: number) => {
      if (p.x < r.x + 0.4 || p.x > r.x + r.W - 0.4 || p.y < r.y - 2.6 || p.y > r.y + r.H - 0.6 || hazardTile(W, p)) return true;
      if (p.dashT > 0 || p.inNoise) return false;
      body.x = p.x - PW / 2;
      body.y = p.y;
      for (const e of lasers) {
        beam.x = e.x + 0.36;
        beam.y = e.y;
        beam.h = e.h;
        if (hit(beam, body) && laserOn(e, t)) return true;
      }
      for (const e of presses) if (Math.abs(e.x + 1 - p.x) < 3 && hit(pressBox(e, t), body)) return true;
      return false;
    };
    const soaked = (p: Body, t: number) =>
      p.dashT <= 0 &&
      drips.some(
        e =>
          (!e.on || laserOn(e as Ent & Blink, t)) &&
          hit({ x: e.x + 0.15, y: e.y, w: 0.7, h: e.h }, { x: p.x - PW / 2, y: p.y, w: PW, h: PH }),
      );
    for (let i = 0; i < stack.length; i++) {
      const s = stack[i];
      if (s.t - t0 > limit) continue;
      const hung = !!s.p.hook,
        grounded = s.p.ground || s.p.coy > 0,
        canPress = grounded || hung || (abil.dbl && s.p.djump),
        // 한참 떨어지는 동안에는 방향을 바꾸지 않는다. 아래 발판은 다른 길로도 닿는다
        falling = !grounded && !hung && !s.p.on && s.p.vy < -14 && s.p.y < base - 5;
      for (const { A, press, now, held } of acts) {
        if (A.jump && (press ? !canPress : grounded || !(s.p.vy > 0))) continue;
        if (A.d && !s.p.oneway) continue;
        if (hung && (A.dashP || (A.jump && !press))) continue;
        if (A.spinP && (hung || s.p.ground || s.p.spinT > 0 || s.p.spinCd > 0 || !hookNear(hooks, s.p))) continue;
        if (falling && !A.spinP && (A.jump || A.dashP || A.l !== s.act?.l || A.r !== s.act?.r)) continue;
        if (A.dashP && (s.p.dashCd > 0 || (!s.p.ground && !s.p.airDash))) continue;
        const p = clone(s.p);
        let t = s.t,
          ok = true,
          side = s.side;
        const flip = decks && { ev: (q: string) => (q === 'jump' || q === 'djump') && (side = side ? 0 : 1) };
        // 서서 때를 기다릴 때는 길게 쉰다. 짧게 끊으면 같은 상태로 보여 걸러진다
        const wait = timed && p.ground && !A.r && !A.l && !A.jump && !A.dashP && Math.abs(p.vx) < 0.1;
        for (let k = 0; k < (wait ? 30 : FRAMES) && ok; k++) {
          t += 1 / 60;
          if (moving.length) {
            const n = Math.round(t * 60);
            for (const m of moving) {
              const [x, y] = (m.path[n] ??= moverPos(m.b, n / 60)),
                [x0, y0] = (m.path[n - 1] ??= moverPos(m.b, (n - 1) / 60));
              m.dx = x - x0;
              m.dy = y - y0;
              m.x = x;
              m.y = y;
            }
          }
          if (decks) env.plats = decks[side!];
          movePlayer(env, p, k ? held : now, 1 / 60, flip as MoveHooks | null);
          for (const q of this.targets) if (Math.abs(q.x - p.x) < 3 && !note.hits.has(q.id) && q.test(p)) note.hits.add(q.id);
          if (p.x < box[0]) box[0] = p.x;
          if (p.x > box[2]) box[2] = p.x;
          if (p.y < box[1]) box[1] = p.y;
          if (p.y > box[3]) box[3] = p.y;
          if (danger(p, t)) ok = false;
          else if (drips.length && soaked(p, t)) p.wet = K.wet;
          if (p.wet > 0) p.hook = null;
        }
        if (!ok) continue;
        const next: Node = { p, t, act: A, side },
          f = p.ground ? this.footOf(p) : undefined;
        if (f !== undefined && f !== home) {
          if (!note.feet.has(f)) note.feet.set(f, next);
          continue;
        } // 다른 발판에 닿으면 그쪽 차례로 넘긴다
        const flags =
          +p.ground + 2 * +p.airDash + 4 * +p.djump + 8 * +(p.dashCd > 0) + 16 * +(p.on !== null) + 32 * +!!p.hook + 64 * +(p.wet > 0);
        // 약한 중력에서는 꼭대기 근처에서 천천히 움직인다. 촘촘히 나누지 않으면 다른 상태를 같은 것으로 본다
        let key = Math.round((p.x - r.x + 4) * 1.5) * 512 + Math.round((p.y - r.y + 4) * (light ? 4 : 1.5));
        key = ((key * 8 + Math.round(p.vx / K.run) + 3) * 16 + Math.round(p.vy / (light ? 3 : 7)) + 8) * 128 + flags;
        key = key * 12 + (timed ? Math.floor(t * (p.ground ? 2 : 1)) % 12 : 0);
        if (decks) key = key * 2 + side!;
        if (seen.add(key)) stack.push(next);
      }
    }
    return note;
  }

  private note(lv: number, f: number, start: Node[]) {
    const { pause: on, ...rest } = this.levels[lv],
      key = JSON.stringify(rest),
      bare = on ? this.levels.findIndex(a => JSON.stringify(a) === key) : -1;
    if (bare >= 0) {
      let n = this.notes[bare].get(f);
      if (!n && !this.feet[f].on?.includes('~')) {
        this.notes[bare].set(f, (n = this.solve(bare, f, start)));
        this.fresh++;
      }
      const far = (c: Box) => n && (c.x > n.box[2] + 1 || c.x + c.w < n.box[0] - 1 || c.y > n.box[3] + 1 || c.y + c.h < n.box[1] - 1);
      if (n && this.envs[lv].crests.every(far)) return n;
    }
    this.fresh++;
    return this.solve(lv, f, start);
  }

  // ---------------------------------------------------------------- 쪽지를 이어 길을 찾는다
  /** from에서 갈 수 있는 것. want를 다 찾으면 멈춘다. want가 없으면 끝까지 푼다 */
  reach(lv: number, from: [number, number], want?: Set<string>): Set<string> {
    const hits = new Set<string>(),
      open = new Map<number, Node[]>(),
      seen = new Set<number>(),
      left = want && new Set(want),
      flood = [] as Note[];
    const take = (n: Note) => {
      flood.push(n);
      for (let q = flood.pop(); q; q = flood.pop()) {
        for (const h of q.hits) {
          hits.add(h);
          left?.delete(h);
        }
        for (const [f, s] of q.feet) {
          const w = open.get(f);
          if (w && w.length < 6) w.push(s);
          if (seen.has(f)) continue;
          seen.add(f);
          const mine = this.notes[lv].get(f);
          if (mine) flood.push(mine);
          else {
            open.set(f, [s]);
            for (const u of this.under[lv]) {
              const m = this.notes[u].get(f);
              if (m) flood.push(m);
            }
          }
        }
      }
    };
    const at = `@${from[0] - this.r.x},${from[1] - this.r.y}`;
    let first = this.starts[lv].get(at);
    if (!first) this.starts[lv].set(at, (first = this.solve(lv, 0, [{ p: { ...newBody(...from), ground: false }, t: 0, act: null }])));
    take(first);
    while (open.size && !(left && !left.size)) {
      let best = -1,
        score = Infinity;
      for (const f of open.keys()) {
        const q = this.feet[f];
        let d = 0;
        if (left) {
          d = Infinity;
          for (const t of this.targets) if (left.has(t.id)) d = Math.min(d, Math.abs((q.x0 + q.x1) / 2 - t.x) + 1.5 * Math.abs(q.y - t.y));
        }
        if (d < score) [best, score] = [f, d];
      }
      const n = this.note(lv, best, open.get(best)!);
      open.delete(best);
      this.notes[lv].set(best, n);
      take(n);
    }
    return hits;
  }

  /**
   * 방을 처음 보는 사람 눈으로 훑는다. 모든 문에서 출발해 닿는 발판을 찾고
   * near: 거기서 어떤 길로도 못 가는데 점프가 조금 모자라 자꾸 뛰어 보게 되는 발판
   * trap: 내려설 수는 있지만 어느 문으로도 나갈 수 없는 발판
   */
  survey(lv: number, from: [number, number][], [reach, clear]: [low: number, high: number]) {
    for (const at of from) this.reach(lv, at);
    type Row = { y: number; x0: number; x1: number; to: Set<Row>; out: boolean; ok: boolean };
    const rows: Row[] = [],
      of = new Map<number, Row>(),
      { r } = this;
    this.feet.forEach((f, i) => {
      if (!i) return;
      let s = rows.at(-1);
      if (f.on) rows.push((s = { y: -1e9, x0: 0, x1: 0, to: new Set(), out: false, ok: false }));
      else if (!s || s.y !== f.y || s.x1 !== f.x0) rows.push((s = { ...f, to: new Set(), out: false, ok: false }));
      if (!f.on) s!.x1 = f.x1;
      of.set(i, s!);
    });
    for (const [f, n] of this.notes[lv]) {
      const s = of.get(f)!;
      s.ok = true;
      for (const m of [n, ...this.under[lv].flatMap(u => this.notes[u].get(f) ?? [])]) {
        s.out ||= [...m.hits].some(h => h.startsWith('>'));
        for (const g of m.feet.keys()) s.to.add(of.get(g)!);
      }
    }
    const near = new Set<string>(),
      trap: string[] = [],
      name = (s: Row) => `${s.x0 - r.x}~${s.x1 - r.x},${s.y - r.y}`,
      inside = (s: Row) => s.y > r.y + 1 && s.y < r.y + r.H - 1 && s.x1 > r.x && s.x0 < r.x + r.W;
    for (const q of rows) {
      if (!q.ok || !inside(q)) continue;
      const seen = new Set([q]);
      for (const n of seen) for (const m of n.to) seen.add(m);
      if (![...seen].some(s => s.out)) trap.push(name(q));
      for (const u of rows) {
        const gap = Math.max(0, u.x0 - q.x1, q.x0 - u.x1),
          rise = u.y - q.y;
        if (inside(u) && !seen.has(u) && gap <= 4 && rise > reach && rise < clear) near.add(`${name(u)}←${name(q)}`);
      }
    }
    return { near: [...near], trap };
  }

  // ---------------------------------------------------------------- 쪽지 보관
  /** 쪽지가 지나간 범위 안의 지형, 물건, 목표의 지문. 이것이 그대로면 쪽지도 그대로다 */
  private print(lv: number, [x0, y0, x1, y1]: Note['box']) {
    const { W, r } = this,
      h = createHash('sha1');
    h.update(JSON.stringify([this.levels[lv], r.W, r.H, r.gravity]));
    const row = [];
    for (let y = Math.floor(y0 - 2); y <= y1 + 3; y++) for (let x = Math.floor(x0 - 2); x <= x1 + 2; x++) row.push(W.at(x, y));
    h.update(new Uint8Array(row));
    const near = ([a, b, c, d]: number[], m: number) => a < x1 + m && c > x0 - m && b < y1 + m && d > y0 - m;
    for (const e of r.ents) {
      const def = thingOf(e.type);
      if (!def || def.check || !near(RoomSolver.span(e as Ent), 6)) continue;
      const { id: _, room: __, stomp: ___, ...own } = e;
      h.update(
        JSON.stringify({
          ...own,
          x: e.x - r.x,
          y: e.y - r.y,
          ...('x2' in e && { x2: Number(e.x2) - r.x, y2: Number((e as Ent & Route).y2) - r.y }),
        }),
      );
    }
    for (const q of this.targets) if (near([q.x, q.y, q.x, q.y], 4)) h.update(`${q.id}@${q.x - r.x},${q.y - r.y};`);
    return h.digest('base64').slice(0, 16);
  }
  private get file() {
    return new URL(this.r.id + '.json', CACHE);
  }
  private name(f: number) {
    const q = this.feet[f];
    return q.on ?? `${q.x0 - this.r.x},${q.x1 - this.r.x},${q.y - this.r.y}`;
  }
  private load() {
    if (!existsSync(this.file)) return;
    const { r } = this,
      kept = JSON.parse(readFileSync(this.file, 'utf8')) as Kept,
      byName = new Map(this.feet.map((_, i) => [this.name(i), i]));
    if (kept.v !== VERSION) return;
    for (const [abil, home, print, box, hits, feet] of kept.notes) {
      const lv = this.levels.findIndex(a => JSON.stringify(a) === abil),
        f = home[0] === '@' ? 0 : byName.get(home),
        at: Note['box'] = [box[0] + r.x, box[1] + r.y, box[2] + r.x, box[3] + r.y];
      if (lv < 0 || f === undefined || this.print(lv, at) !== print) continue;
      const note: Note = { box: at, hits: new Set(hits), feet: new Map() };
      for (const [x, y, vx, t, dashCd, on] of feet) {
        const plat = on
            ? [...(this.envs[lv].decks?.flat() ?? this.envs[lv].env.plats), ...this.envs[lv].env.sol].find(e => e.id === on)
            : null,
          p = { ...newBody(x + r.x, y + r.y), vx, dashCd, on: plat ?? null, oneway: !!plat && !plat.stomp },
          g = this.footOf(p);
        if (g) note.feet.set(g, { p, t, act: null });
      }
      if (note.feet.size !== feet.length) continue;
      if (f) this.notes[lv].set(f, note);
      else this.starts[lv].set(home, note);
      this.reused++;
    }
  }
  save() {
    const { r } = this,
      n = (v: number) => Math.round(v * 1e4) / 1e4,
      kept: Kept = {
        v: VERSION,
        notes: this.levels.flatMap((abil, lv) =>
          [...[...this.starts[lv]], ...[...this.notes[lv]].map(([f, q]) => [this.name(f), q] as const)].map(
            ([home, q]): Kept['notes'][number] => {
              const box: Note['box'] = [n(q.box[0] - r.x), n(q.box[1] - r.y), n(q.box[2] - r.x), n(q.box[3] - r.y)];
              return [
                JSON.stringify(abil),
                home,
                // 되읽을 때와 같은 범위로 지문을 낸다
                this.print(lv, [box[0] + r.x, box[1] + r.y, box[2] + r.x, box[3] + r.y]),
                box,
                [...q.hits],
                [...q.feet.values()].map(({ p, t }) => [
                  n(p.x - r.x),
                  n(p.y - r.y),
                  n(p.vx),
                  n(t),
                  n(Math.max(0, p.dashCd)),
                  p.on?.id ?? '',
                ]),
              ];
            },
          ),
        ),
      };
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(this.file, JSON.stringify(kept));
  }
}
/** 보관한 쪽지. 자리는 모두 방 기준이라 방을 지도에서 옮겨도 쓸 수 있다 */
interface Kept {
  v: string;
  notes: [
    abil: string,
    home: string,
    print: string,
    box: Note['box'],
    hits: string[],
    feet: [x: number, y: number, vx: number, t: number, dashCd: number, on: string][],
  ][];
}
/** 물리나 푸는 법이 바뀌면 보관한 것을 모두 버린다 */
const VERSION = createHash('sha1')
  .update(
    ['../src/engine/physics.ts', '../src/engine/constants.ts', './solve.ts']
      .map(f => readFileSync(new URL(f, import.meta.url), 'utf8'))
      .join(),
  )
  .digest('base64')
  .slice(0, 12);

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
  plats: Ent[] = [],
  /** 이보다 아래로 떨어지면 틀린 길로 친다 */
  low = -Infinity,
  /** 자리를 얼마나 촘촘히 나눠 보는가 */
  fine = 5,
) {
  const env = { W, abil, sol: [] as Ent[], plats, mod: { run } },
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
          if (hazardTile(W, p) || p.y < low || p.x < room.x + 0.4 || p.x > room.x + room.W - 0.4) continue;
          const key = [
            Math.round(p.x * fine),
            Math.round(p.y * fine),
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
