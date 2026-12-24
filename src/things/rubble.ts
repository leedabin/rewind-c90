import type { Sim } from '../engine/sim.ts';
import type { Ent } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

export function crush(sim: Sim, e: Ent) {
  sim.save.got[e.id] = 1;
  sim.ev('rubble', { x: e.x + e.w / 2, y: e.y + e.h / 2, w: e.w, h: e.h });
}
/** 금 간 벽. 폭발로만 무너진다 */
export const rubble: ThingDef<{ w: number; h: number }> = {
  check: 'soft',
  solid: (sim, e) => !sim.got(e.id),
};
