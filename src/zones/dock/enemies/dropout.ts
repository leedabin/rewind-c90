import type { EnemyDef } from '../../../engine/types.ts';

export const dropout: EnemyDef = {
  type: 'dropout',
  zone: 'dock',
  size: [1.25, 1.15],
  armored: true,
  text: {
    name: '드롭아웃',
    def: '소리가 순간적으로 끊기는 결함',
    weak: ['jump'],
    desc: '앞판이 단단해 스핀을 튕겨 낸다. 돌진이 끝나면 위에서 밟는다.',
    more: '앞판 뒤에는 끊긴 소절들이 붙어 있다. 아무에게도 빈틈을 들키고 싶지 않았던 모양이다.',
  },
  step({ sim, e, walk }) {
    const p = sim.p,
      dx = p.x - (e.x + e.w / 2);
    const sees = Math.abs(p.y - e.y) < 2 && Math.abs(dx) < 9;
    if (!e.rush && sees && e.t > 1.2) {
      // 1: 몸을 떨며 예고
      e.rush = 1;
      e.t = 0;
      e.dir = Math.sign(dx) || 1;
      sim.ev('growl', { x: e.x, y: e.y });
    }
    if (e.rush === 1) {
      if (e.t > 0.45) {
        e.rush = 2;
        e.t = 0;
      }
    } else if (e.rush === 2) {
      walk(7.4);
      if (e.t > 1.1) e.rush = e.t = 0;
    } else walk(1.3);
  },
};
