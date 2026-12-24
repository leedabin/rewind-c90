import { hit } from '../engine/physics.ts';
import { one } from '../engine/find.ts';
import type { ThingDef } from './thing.ts';

/** 치면 정해진 시간만 문이 열린다. door: 문의 key, time: 열려 있는 초 */
export const switcher: ThingDef<{ door: string; time: number }> = {
  enter(_, e) {
    e.t = 0;
  },
  step({ sim, e, r, dt, spin }) {
    e.t -= dt;
    if (!spin || e.t > 0 || !hit(spin, { x: e.x, y: e.y, w: 0.9, h: 1.4 })) return;
    const d = one(r, 'door', q => q.key === e.door)!;
    d.closed = false;
    d.openT = e.t = e.time;
    sim.save.used.switch = 1;
    sim.ev('switch', { x: e.x, y: e.y, time: e.time });
  },
};
