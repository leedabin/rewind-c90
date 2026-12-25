/** 중간보스의 공통 규칙: 시작, 문 잠금, 피해, 격파. 저마다의 행동은 zones/minis에 있다. */
import { MINIS } from './index.ts';
import { clamp, hit } from '../../engine/physics.ts';
import type { Sim } from '../../game/sim.ts';
import { all, one } from '../../engine/find.ts';
import type { MiniOpts } from '../../things/mini.ts';
import type { Box, Ent, Loose } from '../../engine/types.ts';

/** 몸의 한 부분. open이면 공격이 통하고, harm이면 닿았을 때 다친다 */
export interface Part extends Box {
  open?: boolean;
  harm?: boolean;
}
/** 모든 중간보스가 갖는 상태. 저마다의 상태는 그 파일에서 자유롭게 붙인다 */
export interface MiniState {
  on: boolean;
  hp: number;
  max: number;
  /** 지금 하는 행동과, 그 행동을 한 시간, 그 안에서 센 횟수 */
  mode: string;
  mt: number;
  k2: number;
  seq: number;
  /** 멈춰 있는 시간 */
  stun: number;
  /** 이번 빈틈에 받은 피해 */
  took: number;
  parts: Part[];
  clang: number;
  phase?: number;
}
export type Mini = Ent & MiniOpts & MiniState;

export interface MiniCtx {
  sim: Sim;
  e: Loose & Mini;
  dt: number;
  ghost: boolean;
  spin: Box | null;
  body: Box;
  /** 전투장의 왼쪽, 오른쪽, 바닥 */
  L: number;
  R: number;
  F: number;
  /** 0: 처음, 1: 체력이 절반 아래 */
  ph: number;
  go(mode: string): void;
  /** 정해진 순서에서 다음 행동을 골라 시작하고, 그 이름을 돌려준다 */
  next(seq: string[][]): string;
  touch(b: Box): boolean;
  /** 바람이나 벨트가 데키를 민다. 전투장 벽에서 멈춘다 */
  push(v: number): void;
}
export interface MiniDef {
  zone: string;
  hp: number;
  text: { name: string; def: string; weak: string[]; desc: string; more: string; need: number };
  /** 등장할 때 화면에 뜨는 한마디 */
  cry: string;
  init(e: Loose & Mini, L: number, R: number, F: number): void;
  step(c: MiniCtx): Part[];
  /** 일시정지로 멈췄을 때 딛고 설 수 있는 것 */
  crests?(e: Loose & Mini): Ent[];
  /** 도감 사진에서 취할 자세 */
  pose?(e: Loose & Mini): object;
  /** 싸우는 동안 카메라를 물리는 정도. 비우면 싸움터 너비에 맞춘다 */
  zoom?: number;
  /** 한 번의 빈틈에서 받을 만큼 받았을 때 몸을 추스른다 */
  shut?(e: Loose & Mini): void;
}

const bounds = (e: Mini) => [e.room.x + e.x1, e.room.x + e.x2, e.room.y + (e.f ?? 3)] as const;
const doors = (e: Mini, closed: boolean) => {
  for (const d of all(e.room, 'door'))
    if (d.key === e.k || (e.arena && d.key === e.arena)) Object.assign(d, { closed: d.after ? !!e.dead : closed, openT: 0 }); // after: 쓰러뜨린 뒤에 나오는 발판
};

export function resetMini(sim: Sim, e: Mini) {
  const def = MINIS[e.k];
  Object.assign(e, {
    on: false,
    hp: def.hp,
    max: def.hp,
    mode: 'idle',
    mt: 0,
    seq: 0,
    k2: 0,
    stun: 0,
    took: 0,
    parts: [],
    globs: [],
    flash: 0,
    clang: 0,
  });
  e.dead = sim.got('mini:' + e.k);
  def.init(e, ...bounds(e));
  doors(e, false);
}
export const miniCrests = (e: Mini) => (e.on ? (MINIS[e.k].crests?.(e) ?? []) : []);
export function startMini(sim: Sim, e: Mini) {
  if (e.on || e.dead) return;
  Object.assign(e, { on: true, mode: 'intro', mt: 0 });
  doors(e, true);
  sim.hist = [];
  sim.shots = [];
  sim.save.seen['mini:' + e.k] = 1;
  sim.ev('miniStart', { k: e.k });
}
export function hitMini(sim: Sim, e: Mini, n: number) {
  if (e.flash > 0 || e.dead || !e.on || e.mode === 'intro') return false;
  e.hp -= n + (sim.save.up.head ?? 0);
  e.flash = 0.34;
  const q = e.parts[0] ?? e;
  sim.ev('bossHit', { x: q.x + (q.w ?? 0) / 2, y: q.y + (q.h ?? 0) / 2 });
  sim.p.tape = Math.min(100, sim.p.tape + 6);
  sim.addFlow(7, 'mini');
  if (e.hp > 0) {
    // 빈틈 하나에 두 번까지만 통한다. 이기려면 패턴을 여러 바퀴 넘겨야 한다
    e.took += n;
    if (e.took >= 4 && !e.stun) {
      e.took = 0;
      MINIS[e.k].shut?.(e);
      Object.assign(e, { mode: 'idle', mt: 0, k2: 0 });
      sim.ev('shut', { x: q.x + (q.w ?? 0) / 2, y: q.y + (q.h ?? 0) / 2 });
    }
    return true;
  }
  e.dead = true;
  e.on = false;
  sim.live = [];
  sim.shots = [];
  sim.save.got['mini:' + e.k] = 1;
  if (e.arena) {
    sim.save.got['arena:' + e.arena] = 1;
    sim.ev('unlock');
  }
  sim.save.codex[e.k] = (sim.save.codex[e.k] ?? 0) + 1;
  doors(e, false);
  sim.p.inv = 2;
  sim.p.hp = sim.maxHp;
  sim.ev('miniDead', { k: e.k, x: q.x + (q.w ?? 0) / 2, y: q.y + (q.h ?? 0) / 2 });
  // 보스 하나에 보상 하나. 예전 저장에서 그 물건을 이미 가졌다면 릴로 갚는다
  const prize = e.room.ents.find(q => q.by === e.k);
  if (prize && sim.got(prize.id)) sim.gain(40, sim.p.x, sim.p.y + 1);
  return true;
}
/** 폭발, 드롭, 튕겨 낸 탄처럼 떨어진 곳에서 온 피해 */
export function blastMini(sim: Sim, x: number, y: number, r: number, n: number, stun = 0) {
  const e = sim.mini;
  if (!e) return false;
  const near = e.parts.some(q => Math.hypot(x - clamp(x, q.x, q.x + q.w), y - clamp(y, q.y, q.y + q.h)) < r);
  if (!near || !hitMini(sim, e, n)) return false;
  if (stun && !e.dead) e.stun = stun;
  return true;
}

export function stepMini(sim: Sim, e: Mini, dt: number, body: Box, spin: Box | null, ghost: boolean) {
  if (e.dead) return;
  const [L, R, F] = bounds(e),
    p = sim.p;
  if (!e.on) {
    if (
      !ghost &&
      !e.wait &&
      p.ground &&
      p.x > L + 2 &&
      p.x < R - 2 &&
      p.y > F - 1 &&
      p.y < F + (e.top ?? 12) &&
      !(e.safe && p.x > e.room.x + e.safe[0] && p.x < e.room.x + e.safe[1])
    )
      startMini(sim, e);
    return;
  }
  // 문이 없는 전투장은 벗어나면 처음으로 돌아간다
  if (!e.arena && !one(e.room, 'door', d => d.key === e.k) && (p.x < L - 5 || p.x > R + 5 || p.y > F + 9)) return resetMini(sim, e);
  e.clang -= dt;
  e.mt += dt;
  if (e.mode === 'intro') {
    if (e.mt > 1.7) Object.assign(e, { mode: 'idle', mt: 0 });
    e.parts = [];
    return;
  }
  if (e.stun > 0) {
    e.stun -= dt;
    e.mt -= dt;
    for (const q of e.parts) Object.assign(q, { open: true, harm: false });
  } else {
    const ph = e.hp <= e.max / 2 ? 1 : 0;
    e.phase = ph;
    const go = (m: string) => Object.assign(e, { mode: m, mt: 0, k2: 0, took: 0 });
    e.parts = MINIS[e.k].step({
      sim,
      e,
      dt,
      ghost,
      spin,
      body,
      L,
      R,
      F,
      ph,
      go,
      next: seq => {
        const m = seq[ph][e.seq++ % seq[ph].length];
        go(m);
        return m;
      },
      push: v => {
        if (!ghost) p.x = Math.max(L + 0.6, Math.min(R - 0.6, p.x + v * dt));
      },
      touch: b => !ghost && hit(b, body) && sim.hurt(b.x + b.w / 2),
    });
  }
  if (ghost || e.dead) return;
  for (const q of e.parts) {
    if (spin && hit(spin, q)) {
      if (q.open) hitMini(sim, e, 2);
      else if (e.clang <= 0 && q.harm) {
        e.clang = 0.4;
        p.vx = (p.x < q.x + q.w / 2 ? -1 : 1) * 8;
        sim.ev('clang', { x: p.x, y: p.y + 0.6 });
      }
      if (e.dead) return;
    } else if (hit(q, body)) {
      if (p.vy < -1 && p.y > q.y + q.h * 0.45) {
        sim.stompBounce(0.25);
        if (q.open) hitMini(sim, e, 2);
        if (e.dead) return;
      } else if (q.harm) sim.hurt(q.x + q.w / 2);
    }
  }
}
