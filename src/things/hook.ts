import type { Ent } from '../engine/types.ts';
import { ride, type Route } from './mover.ts';
import type { ThingDef } from './thing.ts';

/** 목도리를 감는 캡스턴. 길을 적으면 오간다. len: 감겼을 때 목도리의 길이 */
export const hook: ThingDef<Partial<Route> & { len?: number }> = {
  place(e, r) {
    if (!e.per) return;
    e.x2! += r.x;
    e.y2! += r.y;
  },
  carry(sim, e) {
    if (e.per) ride(e as Ent & Route, sim.t);
  },
};
