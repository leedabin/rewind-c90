import { clamp } from '../engine/physics.ts';
import type { Need } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

/** 방과 방 사이의 문. map.ts의 LINKS가 만든다. 양쪽 방의 문은 pair로 짝을 이룬다 */
export const gate: ThingDef<{ w: number; h: number; need: Need; pair: string }> = {
  check: 'soft',
  solid: (sim, e) => !sim.gateOpen(e),
  /** 와이어 셔터: 손잡이에 목도리를 걸어 감아올린다 */
  step({ sim, e, spin }) {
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
