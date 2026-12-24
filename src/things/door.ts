import { hit } from '../engine/physics.ts';
import { one } from '../engine/find.ts';
import type { ThingDef } from './thing.ts';

/** key: 이 문을 다루는 스위치, 전투방, 중간보스의 이름. open: 평소에 열려 있다. after: 쓰러뜨린 뒤에 나오는 발판 */
interface Opts {
  w: number;
  h: number;
  key?: string;
  open?: 1;
  after?: 1;
}
interface State {
  closed: boolean;
  /** 스위치로 열린 문이 닫힐 때까지 남은 초 */
  openT: number;
  k: number;
}
export const door: ThingDef<Opts, State> = {
  init(_, e) {
    e.openT = 0;
    e.k = e.open ? 1 : 0;
    e.closed = !e.open;
  },
  enter(_, e) {
    if (one(e.room, 'mini', m => m.k === e.key)) return; // 중간보스의 문은 중간보스가 다룬다
    e.closed = !e.open;
    e.openT = 0;
  },
  solid: (_, e) => e.closed,
  step({ sim, e, dt, body }) {
    if (e.openT <= 0 || (e.openT -= dt) > 0) return;
    if (hit(body, e)) e.openT = 0.05;
    else {
      e.closed = true;
      sim.ev('doorClose', { x: e.x, y: e.y });
    }
  },
};
