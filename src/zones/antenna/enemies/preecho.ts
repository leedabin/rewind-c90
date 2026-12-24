import type { EnemyDef, Pt } from '../../../engine/types.ts';
import { hit } from '../../../engine/physics.ts';

const GHOST = 1,
  GAP = 0.45,
  PASS = 0.8;

interface State {
  g?: { x0: number; y0: number; x1: number; y1: number };
  ghost?: Pt | null;
  snd?: number;
}
export const preecho: EnemyDef<State> = {
  type: 'preecho',
  zone: 'antenna',
  size: [0.9, 0.9],
  text: {
    name: '프리에코',
    def: '감긴 테이프의 자국이 옮아 소리보다 메아리가 먼저 들리는 현상',
    weak: ['spin'],
    desc: '희미한 유령이 먼저 지나간다. 같은 길로 곧 실체가 온다.',
    more: '언제나 자기보다 조금 먼저 도착한다. 그래서 아무도 놀라게 하지 못한다.',
  },
  step({ sim, e, ghost, spin, body }) {
    // 유령이 먼저 지나가고(GHOST초), 잠시 뒤(GAP초) 같은 길로 실체가 온다
    const p = sim.p;
    if (e.st === 0) {
      e.real = e.ghost = null;
      if (e.t > 1.5 && Math.hypot(p.x - e.x0, p.y - e.y0) < 15 && !ghost && !sim.atDoor) {
        const s = p.x > e.x0 ? -1 : 1;
        e.g = { x0: p.x + s * 11, y0: p.y + 9, x1: p.x - s * 5, y1: p.y - 3.4 };
        e.st = 1;
        e.t = 0;
        sim.ev('ghost', { x: p.x, y: p.y });
      }
      return true;
    }
    const g = e.g!,
      at = (u: number) => ({ x: g.x0 + (g.x1 - g.x0) * u, y: g.y0 + (g.y1 - g.y0) * u });
    const u = (e.t - GHOST - GAP) / PASS;
    e.ghost = e.t < GHOST ? at(e.t / GHOST) : null;
    e.real = u >= 0 && u < 1 ? at(u) : null;
    if (e.real && !e.snd) {
      e.snd = 1;
      sim.ev('comet', { x: e.real.x, y: e.real.y });
    }
    if (u >= 1) {
      e.st = e.t = e.snd = 0;
      return true;
    }
    if (!e.real || ghost) return true;
    const b = { x: e.real.x - 0.45, y: e.real.y - 0.45, w: 0.9, h: 0.9 },
      touching = hit(b, body);
    if ((spin && hit(spin, b)) || (touching && sim.dropping('up'))) {
      e.x = e.real.x - 0.45;
      e.y = e.real.y - 0.45;
      sim.kill(e);
    } else if (touching) sim.hurt(e.real.x + g.x0 - g.x1, 1, e.type);
    return true;
  },
};
