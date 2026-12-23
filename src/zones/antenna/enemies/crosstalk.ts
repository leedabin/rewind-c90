import type { EnemyDef } from '../../../engine/types.ts';
import { clamp, hit } from '../../../engine/physics.ts';
import type { Pt } from '../../../engine/types.ts';

/** 점에서 선분까지의 거리 */
const toLine = (x: number, y: number, a: Pt, b: Pt) => {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    u = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - a.x - dx * u, y - a.y - dy * u);
};

export const crosstalk: EnemyDef = {
  type: 'crosstalk',
  zone: 'antenna',
  size: [0.8, 0.8],
  text: {
    name: '크로스토크',
    def: '옆 트랙의 소리가 새어 섞이는 현상',
    weak: ['spin', 'jump'],
    desc: '신호로 이어진 위성 한 쌍. 하나만 부숴도 연결이 끊긴다.',
    more: '서로 다른 두 사람의 통화가 섞인 뒤로 둘은 한 번도 떨어지지 않았다.',
  },
  step({ sim, e, ghost, spin, body }) {
    // 신호로 이어진 위성 한 쌍. 하나만 부숴도 끊긴다
    const p = sim.p,
      c = { x: e.x0 + 0.4, y: e.y0 + 0.4 };
    const sat = [0, Math.PI].map(a => ({ x: c.x + Math.cos(e.t * 1.1 + a) * 2.5, y: c.y + Math.sin(e.t * 1.1 + a) * 2.5 }));
    e.sat = sat;
    if (ghost) return true;
    for (const s of sat) {
      const b = { x: s.x - 0.45, y: s.y - 0.45, w: 0.9, h: 0.9 };
      const rammed = sim.dropping('up') && hit(b, body);
      if (rammed || (spin && hit(spin, b))) {
        e.x = s.x - 0.4;
        e.y = s.y - 0.4;
        sim.kill(e);
        return true;
      }
      if (!hit(b, body)) continue;
      if (p.vy < -1 && p.y > s.y - 0.05) {
        sim.stompBounce(0.3);
        e.x = s.x - 0.4;
        e.y = s.y - 0.4;
        sim.kill(e);
      } else sim.hurt(s.x, 1, e.type);
      return true;
    }
    if (toLine(p.x, p.y + 0.6, sat[0], sat[1]) < 0.42) sim.hurt(c.x, 1, e.type);
    return true;
  },
};
