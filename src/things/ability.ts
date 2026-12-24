import type { AbilityId } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

/** 능력을 주는 테이프. arena: 이 전투방을 이겨야 집을 수 있다 */
export const ability: ThingDef<{ a: AbilityId; arena?: string }> = {
  unseen: true,
  check: 'goal',
  id: o => `ability:${o.a}`,
  step({ sim, e, ghost }) {
    const p = sim.p;
    if (ghost || sim.abil[e.a] || (e.arena && !sim.got('arena:' + e.arena))) return;
    if (Math.abs(p.x - e.x - 0.5) >= 1 || Math.abs(p.y - e.y) >= 1.6) return;
    sim.abil[e.a] = 1;
    sim.hist = [];
    Object.assign(p, { state: 'cut', st: 0.4, vx: 0, hook: null, tape: 100 });
    sim.ev('ability', { a: e.a, x: e.x + 0.5, y: e.y + 1 });
  },
};
