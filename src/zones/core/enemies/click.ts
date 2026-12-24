import type { EnemyDef } from '../../../engine/types.ts';

const PERIOD = 1.15;

interface State {
  x2: number;
  y2: number;
  k: number;
  lk?: number;
  ph: number;
}
export const click: EnemyDef<State> = {
  type: 'click',
  zone: 'core',
  size: [1, 1],
  text: {
    name: '클릭',
    def: '녹음을 끊고 이은 자리에서 나는 딱 소리',
    weak: ['spin', 'jump'],
    desc: '두 자리를 오가며 박자마다 나타난다. 빈자리에서 먼저 기다린다.',
    more: '두 자리 사이의 기억은 잘려 나갔다. 본인도 그 사실을 모른다.',
  },
  step({ sim, e, ghost }) {
    // 두 자리(x0,y0)와 (x2,y2)를 박자마다 오간다. x2, y2는 방 기준 좌표
    const p = sim.p;
    e.k = Math.floor(e.t / PERIOD) % 2;
    e.ph = (e.t % PERIOD) / PERIOD;
    if (e.k !== e.lk) {
      e.lk = e.k;
      e.x = e.k ? e.room.x + e.x2 : e.x0;
      e.y = e.k ? e.room.y + e.y2 : e.y0;
      if (!ghost && Math.hypot(e.x - p.x, e.y - p.y) < 13) sim.ev('clickOn', { x: e.x + 0.5, y: e.y + 0.5 });
    }
    return e.ph < 0.12; // 막 나타난 순간에는 닿아도 다치지 않는다
  },
};
