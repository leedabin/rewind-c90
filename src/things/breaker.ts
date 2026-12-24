import { hit } from '../engine/physics.ts';
import type { PowerId } from '../engine/types.ts';
import { POWER } from '../world/map.ts';
import type { ThingDef } from './thing.ts';

/** 차단기. 어느 격벽의 전원인지는 map.ts의 POWER에 있다. 방마다 하나 */
export const breaker: ThingDef = {
  check: 'goal',
  id: (_, room) => `breaker:${room}`,
  step({ sim, e, r, spin }) {
    if (!spin || sim.got(e.id) || sim.fighting || !hit(spin, { x: e.x, y: e.y, w: 1, h: 1.8 })) return;
    sim.save.got[e.id] = 1;
    const k = (Object.keys(POWER) as PowerId[]).find(q => POWER[q].on.includes(r.id))!,
      on = POWER[k].on.filter(q => sim.got('breaker:' + q)).length;
    sim.ev('breaker', { x: e.x + 0.5, y: e.y + 1, k, on, of: POWER[k].on.length });
  },
};
