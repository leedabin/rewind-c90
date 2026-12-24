import { K } from '../engine/constants.ts';
import type { ThingDef } from './thing.ts';

/** 밟으면 높이 튀어 오르는 스피커. sq: 눌린 정도 */
export const bounce: ThingDef = {
  size: [1, 1],
  bouncy: true,
  solid: () => true,
  stomp(sim, e) {
    e.sq = 1;
    sim.ev('boing', { x: e.x + 0.5, y: e.y + 1 });
    return K.bounce;
  },
};
/** 같은 규칙, 다른 생김새 */
export const bouncepad: ThingDef = { ...bounce };
