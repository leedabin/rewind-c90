import type { EnemyDef } from '../../../engine/types.ts';
import { hit } from '../../../engine/physics.ts';

/** 붙박이 스피커에 핀 곰팡이. 포자 구름은 스핀으로 흩어 버릴 수 있다. cl: 떠 있는 구름 */
interface State {
  cl?: { x: number; y: number; vx: number; vy: number; t: number; r?: number } | null;
}
export const puff: EnemyDef<State> = {
  type: 'puff',
  zone: 'wet',
  size: [1.3, 1.1],
  text: {
    name: '몰드',
    def: '습한 곳의 테이프에 피는 곰팡이',
    weak: ['spin', 'jump'],
    desc: '부풀었다가 포자를 뿜는다. 구름은 한참 떠 있지만, 목도리를 휘두르면 흩어진다.',
    more: '포자가 터질 때 아주 작게 소리가 난다. 이 보관고에서 마지막으로 재생된 자장가의 앞 소절이다.',
  },
  step({ sim, e, dt, ghost, spin, body }) {
    const cx = e.x + e.w / 2,
      near = Math.hypot(sim.p.x - cx, sim.p.y - e.y) < 11;
    if (e.st === 0 && e.t > (e.hard ? 1.6 : 2.4) && near && !sim.atDoor) {
      e.st = 1;
      e.t = 0;
    } else if (e.st === 1 && e.t > 0.6) {
      e.st = e.t = 0;
      const d = Math.max(-1, Math.min(1, (sim.p.x - cx) / 4));
      e.cl = { x: cx + d * 0.6, y: e.y + 1.5, vx: d * 2.6, vy: 1.5, t: 0 };
      sim.ev('puff', { x: cx, y: e.y + 1.2 });
    }
    const c = e.cl;
    if (!c) return;
    c.t += dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.vx *= 1 - 1.1 * dt;
    c.vy *= 1 - 1.5 * dt;
    const r = Math.min(1.25, 0.5 + c.t * 1.6);
    c.r = r;
    if (spin && hit(spin, { x: c.x - r, y: c.y - r, w: r * 2, h: r * 2 })) {
      e.cl = null;
      sim.ev('clearAir', { x: c.x, y: c.y });
    } else if (c.t > 3) e.cl = null;
    else if (!ghost && c.t > 0.2 && hit(body, { x: c.x - r * 0.65, y: c.y - r * 0.65, w: r * 1.3, h: r * 1.3 })) sim.hurt(c.x, 1, 'puff');
  },
};
