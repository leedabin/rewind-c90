import { clamp, hit } from '../engine/physics.ts';
import type { ThingDef } from './thing.ts';

/** l, r: 연필이 꽂힌 쪽. slack: 다시 늘어지는 데 걸리는 초, deep: 늘어졌을 때의 깊이 */
interface Opts {
  w: number;
  l?: 1;
  r?: 1;
  slack?: number;
  deep?: number;
}
/** k: 팽팽한 정도 0~1, hold: 팽팽함이 버티는 시간, turn: 연필을 돌린 횟수 */
interface State {
  k: number;
  hold: number;
  turn?: number;
}
/** 늘어진 테이프 다리. 릴에 꽂힌 연필을 돌리면 팽팽해지고, 습기를 먹어 천천히 다시 늘어진다 */
export const strap: ThingDef<Opts, State> = {
  resets: true,
  init(sim, e) {
    e.h = 0.3;
    e.k = e.hold = 0;
    if (sim.p) strap.carry!(sim, e, 0);
  },
  plat: e => e.k > 0.12,
  carry(sim, e, dt) {
    if ((e.hold -= dt) <= 0) e.k = Math.max(0, e.k - dt / (e.slack ?? 11));
    const u = clamp((sim.p.x - e.x) / e.w, 0, 1),
      y = e.y0 - 0.3 - (1 - e.k) * (e.deep ?? 3) * 4 * u * (1 - u);
    e.dy = sim.p.on === e ? y - e.y : 0;
    e.y = y;
  },
  step({ sim, e, spin }) {
    if (!spin || e.flash > 0) return;
    for (const cx of [e.l ? e.x - 1.1 : null, e.r ? e.x + e.w + 1.1 : null])
      if (cx !== null && hit(spin, { x: cx - 0.6, y: e.y0, w: 1.2, h: 1.6 })) {
        e.flash = 0.4;
        e.turn = (e.turn ?? 0) + 1;
        e.k = Math.min(1, e.k + 0.36);
        e.hold = 2.5;
        sim.save.used.crank = 1;
        sim.ev('crank', { x: cx, y: e.y0 + 0.9, k: e.k });
      }
  },
};
