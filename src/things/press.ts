import { hit, pressBox, pressY } from '../engine/physics.ts';
import type { ThingDef } from './thing.ts';

/** 프레스: 내려찍는 머리에 깔릴 때만 다친다. 기둥은 옆에서 막기만 한다. per: 한 번 찍는 주기, ph: 시작을 늦추는 초 */
export const press: ThingDef<{ w: number; h: number; per: number; ph: number }, { dn?: number }> = {
  danger: e => ({ x: e.x, y: e.y, w: e.w, h: e.h }),
  step({ sim, e, ghost, body }) {
    const k = pressY(e, sim.t);
    if (k >= 1 && !e.dn) {
      e.dn = 1;
      sim.ev('press', { x: e.x + 1, y: e.y });
    }
    if (k < 0.5) e.dn = 0;
    if (ghost) return;

    const p = sim.p,
      q = pressBox(e, sim.t);
    if (!hit(q, body)) return;
    const left = body.x + body.w - q.x, // 왼쪽으로 밀어낼 거리
      right = q.x + q.w - body.x,
      side = Math.min(left, right),
      falling = k > pressY(e, sim.t - 1 / 60);
    if (falling && side > 0.2 && body.y < q.y + 0.9) return sim.hazard('press');
    // 올라가는 머리에 아래에서 부딪히면 고개만 숙인다
    if (body.y + body.h - q.y < 0.35 && body.y < q.y) {
      p.vy = Math.min(p.vy, 0);
      p.y = q.y - body.h - 0.01;
      return;
    }
    p.x += left < right ? -left : right;
    if ((left < right ? 1 : -1) * p.vx > 0) p.vx = 0;
  },
};
