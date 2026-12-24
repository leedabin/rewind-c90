import { type BossState, stepBoss } from '../zones/core/boss.ts';
import type { ThingDef } from './thing.ts';

/** 마지막 보스가 서는 자리. x1~x2가 전투장이다 */
export const boss: ThingDef<{ x1: number; x2: number }, BossState> = {
  check: 'soft',
  init(sim, e) {
    sim.boss = e;
  },
  step: ({ sim, e, dt, body, spin, ghost }) => stepBoss(sim, e, dt, body, spin, ghost),
};
