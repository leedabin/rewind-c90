import { type MiniState, miniCrests, resetMini, stepMini } from '../zones/minis/rules.ts';
import type { MiniName } from '../zones/minis/index.ts';
import type { ThingDef } from './thing.ts';

/** 중간보스가 서는 자리. 움직임은 zones/minis, 공통 규칙은 minis/rules.ts에 있다 */
export interface MiniOpts {
  k: MiniName;
  /** 전투장의 왼쪽과 오른쪽(방 기준), 바닥 높이 */
  x1: number;
  x2: number;
  f?: number;
  /** 전투방의 마지막 차례로 나온다 */
  arena?: string;
  /** 저절로 시작하지 않는다 */
  wait?: 1;
  /** 이 구간과 이 높이 위에서는 시작하지 않는다 */
  safe?: [number, number];
  top?: number;
}
export const mini: ThingDef<MiniOpts, MiniState> = {
  check: 'soft',
  id: o => `mini:${o.k}`,
  enter: resetMini,
  crests: (_, e) => miniCrests(e),
  step: ({ sim, e, dt, body, spin, ghost }) => stepMini(sim, e, dt, body, spin, ghost),
};
