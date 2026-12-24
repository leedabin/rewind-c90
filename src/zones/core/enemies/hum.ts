import type { EnemyDef } from '../../../engine/types.ts';
import { overlapTiles } from '../../../engine/physics.ts';

interface State {
  pull: number;
}
export const hum: EnemyDef<State> = {
  type: 'hum',
  zone: 'core',
  size: [1.2, 1.2],
  text: {
    name: '험',
    def: '전기가 흐르는 곳에서 배어드는 낮은 울림',
    weak: ['spin', 'jump'],
    desc: '코일로 데키의 테이프를 끌어당긴다. 버티는 대신 끌려가면 먼 곳까지 닿는다.',
    more: '무언가를 붙잡아 두는 일이 원래 임무였다. 놓는 법은 배우지 못했다.',
  },
  step({ sim, e, dt, ghost }) {
    // 끌어당기는 전자석. 인력을 이용하면 먼 곳까지 닿는다
    const p = sim.p;
    e.y = e.y0 + Math.sin(e.t * 1.6) * 0.25;
    const dx = e.x + 0.6 - p.x,
      dy = e.y - p.y,
      d = Math.hypot(dx, dy) || 1;
    e.pull = d < 6.5 ? 1 - d / 6.5 : 0;
    if (!e.pull || ghost || p.dashT > 0) return;
    if (p.ground) {
      const nx = p.x + (dx / d) * 1.7 * dt;
      if (!overlapTiles(sim.W, nx, p.y, p)) p.x = nx;
    } else {
      p.vx += (dx / d) * 30 * dt;
      p.vy += (dy / d) * 26 * dt;
    }
  },
};
