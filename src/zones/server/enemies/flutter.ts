import type { EnemyDef } from '../../../engine/types.ts';
import { T } from '../../../engine/constants.ts';

export const flutter: EnemyDef = {
  type: 'flutter',
  zone: 'server',
  size: [1.1, 0.7],
  text: {
    name: '플러터',
    def: '테이프 속도가 빠르게 떨리는 결함',
    weak: ['spin', 'jump'],
    desc: '빠져나온 테이프를 날개로 쓴다. 몸을 떨면 곧 내리꽂는다.',
    more: '날개에 남은 녹음은 여름 매미 소리다. 우주에서는 들을 일이 없는 소리.',
  },
  step({ sim, e, dt }) {
    const p = sim.p,
      dx = p.x - e.x - e.w / 2,
      dy = p.y + 0.6 - e.y - e.h / 2;
    if (e.st === 0) {
      // 제자리를 맴돈다
      e.x += (e.x0 - e.x) * 2 * dt;
      e.y += (e.y0 + Math.sin(e.t * 3) * 0.4 - e.y) * 4 * dt;
      if (e.t > 1 && !sim.atDoor && Math.hypot(dx, dy) < 7.5 && dy < 1) {
        e.st = 1;
        e.t = 0;
        sim.ev('screech', { x: e.x, y: e.y });
      }
    } else if (e.st === 1) {
      // 뒤로 물러나며 떤다
      e.x -= Math.sign(dx) * 1.2 * dt;
      e.y += 1.4 * dt;
      if (e.t > 0.42) {
        const d = Math.hypot(dx, dy) || 1;
        e.vx = (dx / d) * 11;
        e.vy = (dy / d) * 11;
        e.st = 2;
        e.t = 0;
      }
    } else {
      // 내리꽂는다
      const nx = e.x + e.vx * dt,
        ny = e.y + e.vy * dt;
      if (sim.W.at(nx + e.w / 2, ny + e.h / 2) === T.AIR) {
        e.x = nx;
        e.y = ny;
      }
      e.vx *= 0.985;
      if (e.vy < 6) e.vy += 14 * dt;
      if (e.t > 0.85) e.st = e.t = 0;
    }
    e.dir = dx < 0 ? -1 : 1;
  },
};
