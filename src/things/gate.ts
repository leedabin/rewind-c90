import { clamp } from '../engine/physics.ts';
import type { Sim } from '../game/sim.ts';
import type { Ent, Need } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

/** 이 거리 안에서 능력을 써야 열린다 */
const NEAR = 9;
const reach = (sim: Sim, e: Ent) => Math.hypot(sim.p.x - e.x - e.w / 2, sim.p.y + 0.7 - e.y - e.h / 2) < NEAR;
/** 덱이 둘인 문은 한쪽만 돌고 있다. 곁에서 두 번 뛰면 나머지 하나도 돌기 시작한다 */
function both(sim: Sim, e: Ent & { need: Need; pair: string }) {
  if (sim.gateOpen(e) || !reach(sim, e) || !sim.events.some(q => q.type === 'djump')) return;
  sim.save.got['open:' + e.pair] = 1;
  sim.ev('dub', { x: e.x + e.w / 2, y: e.y + e.h / 2 });
}
/** 쉬지 않고 도는 문은 곁에서 한 번 멈추면 날이 걸려 다시 돌지 않는다 */
function halt(sim: Sim, e: Ent & { need: Need; pair: string }) {
  if (sim.still <= 0 || sim.gateOpen(e)) return;
  if (!reach(sim, e)) return;
  const at = { x: e.x + e.w / 2, y: e.y + e.h / 2 };
  sim.save.got['open:' + e.pair] = 1;
  sim.ev('jam', at);
}
/** 방과 방 사이의 문. map.ts의 LINKS가 만든다. 양쪽 방의 문은 pair로 짝을 이룬다 */
export const gate: ThingDef<{ w: number; h: number; need: Need; pair: string }> = {
  check: 'soft',
  solid: (sim, e) => !sim.gateOpen(e),
  /** 와이어 셔터: 손잡이에 목도리를 걸어 감아올린다 */
  step({ sim, e, spin }) {
    if (e.need === 'pause') return halt(sim, e);
    if (e.need === 'dbl') return both(sim, e);
    if (e.need !== 'wire' || !spin || sim.gateOpen(e) || e.flash > 0) return;
    const p = sim.p,
      near = Math.hypot(p.x - clamp(p.x, e.x, e.x + e.w), p.y + 0.7 - clamp(p.y + 0.7, e.y, e.y + e.h));
    if (near > 3.4) return;
    e.flash = 0.4;
    const at = { x: e.x + e.w / 2, y: e.y + e.h / 2 };
    if (!sim.abil.wire) return sim.ev('slip', at);
    sim.save.got['open:' + e.pair] = 1;
    sim.ev('winch', at);
  },
};
