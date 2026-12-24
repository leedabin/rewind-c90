import { hit, laserOn } from '../engine/physics.ts';
import type { ThingDef } from './thing.ts';

/** 켜져 있는 초, 꺼져 있는 초, 시작을 늦추는 초 */
export interface Blink {
  on: number;
  off: number;
  ph: number;
}
/** 정해진 박자로 켜지고 꺼지는 레이저 */
export const laser: ThingDef<Blink & { h: number }> = {
  unseen: true,
  danger: e => ({ x: e.x, y: e.y, w: 1, h: e.h }),
  step({ sim, e, ghost, body }) {
    if (!ghost && laserOn(e, sim.t) && hit({ x: e.x + 0.36, y: e.y, w: 0.28, h: e.h }, body)) sim.hazard('laser');
  },
};
