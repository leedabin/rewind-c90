import type { EnemyDef } from '../../../engine/types.ts';

export const hiss: EnemyDef = {
  type: 'hiss',
  zone: 'server',
  size: [0.9, 1],
  clear: 15,
  text: {
    name: '히스',
    def: '녹음 바탕에 깔리는 높은 잡음',
    weak: ['spin'],
    desc: '소리 덩어리를 쏜다. 스핀으로 맞받아치면 그대로 돌아간다.',
    more: '원래는 안내 방송 스피커였다. 이제 같은 말을 되풀이할 뿐이다. “쉬이이이.”',
  },
  step({ sim, e }) {
    const p = sim.p,
      cx = e.x + 0.45,
      cy = e.y + 0.6,
      d = Math.hypot(p.x - cx, p.y + 0.6 - cy);
    e.dir = p.x < cx ? -1 : 1;
    if (d < 14 && e.t > 1.9 && !sim.atDoor) {
      e.t = 0;
      sim.shoot(cx + e.dir * 0.5, cy, ((p.x - cx) / d) * 7, ((p.y + 0.6 - cy) / d) * 7);
    }
  },
};
