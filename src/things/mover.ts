import { moverPos } from '../engine/physics.ts';
import type { Ent } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

/** 오가는 길의 다른 끝(방 기준)과 한 번 오가는 시간 */
export interface Route {
  x2: number;
  y2: number;
  per: number;
}
export function ride(e: Ent & Route, t: number) {
  const [x, y] = moverPos({ x: e.x0, y: e.y0, x2: e.x2, y2: e.y2, per: e.per }, t);
  e.dx = Math.abs(x - e.x) > 1 ? 0 : x - e.x;
  e.dy = Math.abs(y - e.y) > 1 ? 0 : y - e.y;
  e.x = x;
  e.y = y;
}

/** 두 자리를 오가는 발판 */
export const mover: ThingDef<Route & { w: number }> = {
  place(e, r) {
    e.x2 += r.x;
    e.y2 += r.y;
  },
  init(_, e) {
    e.h = 0.5;
  },
  carry: (sim, e) => ride(e, sim.t),
  plat: () => true,
};
