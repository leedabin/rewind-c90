import type { EnemyDef } from '../../../engine/types.ts';
import { T } from '../../../engine/constants.ts';
import { clamp, hit } from '../../../engine/physics.ts';

const LEASH = 9;
/**
 * 데키 머리 위까지 내려와 맴돌다 내리꽂는다. 꽂힌 뒤에는 날개가 엉켜 바닥에서 퍼덕이고, 그동안은 스쳐도 다치지 않는다.
 * 덤빌 때마다 칠 틈이 한 번씩 생긴다.
 */
export const flutter: EnemyDef = {
  type: 'flutter',
  zone: 'server',
  size: [1.1, 0.7],
  text: {
    name: '플러터',
    def: '테이프 속도가 빠르게 떨리는 결함',
    weak: ['spin', 'jump'],
    desc: '머리 위로 내려와 몸을 떨면 곧 내리꽂는다. 바닥에 꽂히면 날개가 엉켜 한동안 날지 못한다.',
    more: '날개에 남은 녹음은 여름 매미 소리다. 우주에서는 들을 일이 없는 소리.',
  },
  step({ sim, e, dt, spin, body }) {
    const p = sim.p,
      dx = p.x - e.x - e.w / 2,
      dy = p.y + 0.6 - e.y - e.h / 2,
      wave = e.id.startsWith('wave:'),
      near = !sim.atDoor && !sim.mini && Math.abs(p.x - e.x0) < (wave ? 60 : LEASH + 6) && p.y < e.y0 + 5 && e.y0 - p.y < 16;
    if (e.st === 0) {
      // 데키를 보면 스핀이 닿는 높이까지 내려와 따라다닌다. 멀어지면 제자리로 돌아간다
      const tx = near ? clamp(p.x - Math.sign(dx) * 2.6, e.x0 - (wave ? 60 : LEASH), e.x0 + (wave ? 60 : LEASH)) : e.x0,
        ty = (near ? p.y + 2.5 : e.y0) + Math.sin(e.t * 4) * 0.3,
        d = Math.hypot(tx - e.x, ty - e.y) || 1,
        v = Math.min(d * 3, near ? 7.5 : 5) * dt,
        nx = e.x + ((tx - e.x) / d) * v,
        ny = e.y + ((ty - e.y) / d) * v,
        free = (x: number, y: number) =>
          sim.W.at(x + 0.1, y) !== T.SOLID && sim.W.at(x + e.w - 0.1, y) !== T.SOLID && sim.W.at(x + e.w / 2, y + e.h) !== T.SOLID;
      if (free(nx, e.y)) e.x = nx;
      if (free(e.x, ny)) e.y = ny;
      else if (near) e.x += Math.sign(dx) * 4 * dt; // 발판에 걸리면 옆으로 비켜 내려온다
      if (near && e.t > 0.7 && Math.hypot(dx, dy) < 5.5) {
        e.st = 1;
        e.t = 0;
        sim.ev('screech', { x: e.x, y: e.y });
      }
    } else if (e.st === 1) {
      // 살짝 떠오르며 떤다
      e.y += 0.9 * dt;
      if (e.t > 0.4) {
        const d = Math.hypot(dx, dy) || 1;
        e.vx = (dx / d) * 12;
        e.vy = Math.min(-3, (dy / d) * 12);
        e.st = 2;
        e.t = 0;
      }
    } else if (e.st === 2) {
      const nx = e.x + e.vx * dt,
        ny = e.y + e.vy * dt,
        at = (x: number, y: number) => sim.W.at(x, y);
      if (at(nx + (e.vx > 0 ? e.w : 0), e.y + 0.3) !== T.SOLID) e.x = nx;
      const floor = at(e.x + e.w / 2, ny);
      if (floor !== T.AIR && floor !== T.NOISE) {
        // 꽂혔다
        e.y = Math.floor(ny) + 1;
        e.st = 3;
        e.t = 0;
        sim.ev('flop', { x: e.x + e.w / 2, y: e.y });
      } else e.y = ny;
      e.vy -= 10 * dt;
      if (e.t > 1.1) e.st = e.t = 0;
    } else {
      if (e.t > 1.25) {
        e.st = e.t = 0;
        return;
      }
      // 퍼덕이는 동안은 스핀과 밟기만 통한다. 스쳐도 다치지 않는다
      if (!spin && p.vy >= -1 && hit(e, body)) return true;
    }
    e.dir = dx < 0 ? -1 : 1;
  },
};
