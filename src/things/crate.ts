import { FLOW, K, T } from '../engine/constants.ts';
import { hit } from '../engine/physics.ts';
import type { Sim } from '../game/sim.ts';
import type { Ent, Room } from '../engine/types.ts';
import { all } from '../engine/find.ts';
import type { ThingDef } from './thing.ts';

export function breakCrate(sim: Sim, c: Ent) {
  if (sim.got(c.id)) return;
  const s = sim.save,
    r = c.room;
  s.got[c.id] = 1;
  // 잇달아 부술수록 릴이 많이 나온다
  sim.combo++;
  sim.comboT = 1.5;
  const n = 2 + (Math.abs(Math.floor(c.x * 7 + c.y * 3)) % 3) + Math.min(6, sim.combo - 1);
  sim.ev('crate', { x: c.x + 0.5, y: c.y + 0.5, n: sim.combo });
  sim.gain(n, c.x + 0.5, c.y + 0.6);
  sim.addFlow(FLOW.crate, 'crate');
  // 방의 상자를 전부 부수면 배송 완료 도장을 찍는다. 도장은 정비의 다음 단계를 연다
  const crates = all(r, 'crate');
  if (crates.length < 3 || s.got['stamp:' + r.id] || !crates.every(e => sim.got(e.id))) return;
  s.got['stamp:' + r.id] = 1;
  sim.gain(15, sim.p.x, sim.p.y + 1);
  sim.ev('stamp', { x: sim.p.x, y: sim.p.y + 1.2, n: sim.stamps });
}

/** 받침이 사라진 상자는 떨어진다 */
export function settle(sim: Sim, c: Ent, r: Room, dt: number) {
  const holds = (t: number) => t !== T.AIR && t !== T.SPIKE_U && t !== T.SPIKE_D && t !== T.NOISE;
  const y0 = c.y;
  let floor = holds(sim.W.at(c.x + 0.5, c.y - 0.02)) ? Math.floor(c.y - 0.02) + 1 : -1e9;
  for (const q of r.ents)
    if (q !== c && q.stomp && !q.dead && !sim.got(q.id) && Math.abs(q.x - c.x) < 0.9 && q.y < c.y - 0.4) floor = Math.max(floor, q.y + 1);
  for (const q of all(r, 'rubble'))
    if (!sim.got(q.id) && c.x + 0.5 > q.x && c.x + 0.5 < q.x + q.w && q.y < c.y - 0.4) floor = Math.max(floor, q.y + q.h);
  if (c.y <= floor + 0.001) {
    c.y = Math.max(c.y, floor);
    c.vy = c.dy = 0;
    return;
  }
  c.vy = Math.max(-16, c.vy - 50 * dt);
  let ny = c.y + c.vy * dt;
  if (holds(sim.W.at(c.x + 0.5, ny))) ny = Math.floor(ny) + 1;
  if (ny <= floor) {
    ny = floor;
    c.vy = 0;
  }
  c.y = ny;
  c.dy = c.y - y0;
  if (c.vy === 0) sim.ev('land', { v: 6 });
}

/** 배송 상자. 무엇에 맞아도 부서진다 */
export const crate: ThingDef = {
  unseen: true,
  size: [1, 1],
  check: 'soft',
  solid: (sim, e) => !sim.got(e.id),
  step({ sim, e, r, dt, spin }) {
    settle(sim, e, r, dt);
    if (spin && hit(spin, e)) breakCrate(sim, e);
  },
  stomp(sim, e, inp) {
    breakCrate(sim, e);
    return inp.jump ? K.stompHi : K.stomp;
  },
  struck: breakCrate,
};
