import { K } from '../engine/constants.ts';
import { hit, laserOn, letGo } from '../engine/physics.ts';
import type { Ent } from '../engine/types.ts';
import type { Blink } from './laser.ts';
import type { ThingDef } from './thing.ts';

/** 물줄기는 다치게 하지 않는다. 목도리를 적셔 캡스턴에서 미끄러지게 할 뿐이다. 박자를 적지 않으면 늘 흐른다 */
export const drip: ThingDef<Partial<Blink> & { h: number }> = {
  step({ sim, e, ghost, body }) {
    const p = sim.p;
    if (ghost || p.dashT > 0 || (e.on && !laserOn(e as Ent & Blink, sim.t))) return;
    if (!hit({ x: e.x + 0.15, y: e.y, w: 0.7, h: e.h }, body)) return;
    if (p.wet <= 0) sim.ev('soak', { x: p.x, y: p.y + 0.9 });
    p.wet = K.wet;
    if (!p.hook) return;
    sim.ev('slip', { x: p.hook.x + 0.5, y: p.hook.y + 0.5, wet: true });
    letGo(p);
  },
};
