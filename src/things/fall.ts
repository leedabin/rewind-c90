import type { ThingDef } from './thing.ts';

/** 밟으면 금이 가고 떨어졌다가 돌아오는 발판. state 0: 멀쩡함, 1: 금이 감, 2: 떨어짐 */
export const fall: ThingDef<{ w: number }, { state: number }> = {
  resets: true,
  init(_, e) {
    e.h = 0.5;
    e.state = 0;
  },
  plat: e => e.state < 2,
  land(sim, e) {
    if (e.state !== 0) return;
    e.state = 1;
    e.t = 0.55;
    sim.ev('crack', { x: e.x, y: e.y });
  },
  carry(sim, e, dt) {
    if (e.state === 1 && (e.t -= dt) <= 0) {
      e.state = 2;
      e.t = 2.2;
      sim.ev('fall', { x: e.x, y: e.y });
    } else if (e.state === 2) {
      e.vy -= 40 * dt;
      e.y += e.vy * dt;
      if ((e.t -= dt) <= 0) {
        e.state = 0;
        e.vy = 0;
        e.y = e.y0;
        sim.ev('back', { x: e.x, y: e.y });
      }
    }
  },
};
