import type { EnemyDef } from '../../../engine/types.ts';
import { T } from '../../../engine/constants.ts';
import { hit } from '../../../engine/physics.ts';

/** st 0: 벽인 척한다, 1: 움찔, 2: 뛴다, 3: 쉰다. flat: 밟혀서 꺼져 있는 시간 */
interface State {
  flat?: number;
}
export const foam: EnemyDef<State> = {
  zone: 'anechoic',
  size: [1.4, 0.9],
  text: {
    name: '흡음 쐐기',
    def: '벽에서 떨어져 나온 스펀지',
    weak: ['spin'],
    desc: '벽 장식인 척 엎드려 있다가 가까이 가면 뛰어든다. 밟으면 푹 꺼질 뿐 튀어 오르지 않는다. 휘둘러야 뜯어진다.',
    more: '속을 뜯어 보니 삼킨 소리가 들어 있었다. 하품, 의자 끄는 소리, “수고하셨습니다.”',
  },
  step({ sim, e, dt, ghost, spin, body }) {
    const p = sim.p,
      cx = e.x + e.w / 2,
      d = p.x - cx,
      W = sim.W;
    if ((e.flat ?? 0) > 0) {
      e.flat! -= dt;
      if (e.flat! <= 0) e.st = e.t = 0;
    }
    if (e.st === 0 && Math.abs(d) < 4 && Math.abs(p.y - e.y) < 3 && e.t > 0.5 && !(e.flat! > 0) && !sim.atDoor) {
      e.st = 1;
      e.t = 0;
      e.dir = d < 0 ? -1 : 1;
    } else if (e.st === 1 && e.t > 0.34) {
      const to = cx + e.dir * 4,
        ground = [cx + e.dir * 1.5, cx + e.dir * 2.8, to].every(x => W.at(x, e.y - 0.5) === T.SOLID && W.at(x, e.y + 0.4) === T.AIR),
        door = e.room.doors.some(q => Math.abs(q.at[1] - e.y) < 3 && Math.abs(q.at[0] - to) < 7);
      e.vx = ground && !door ? e.dir * 7.2 : 0;
      e.vy = 12;
      e.st = 2;
      e.t = 0;
      sim.ev('flop', { x: cx, y: e.y });
    } else if (e.st === 2) {
      e.vy -= 44 * dt;
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      if (e.vy < 0 && e.y <= e.y0) {
        e.y = e.y0;
        e.st = 3;
        e.t = 0;
      }
    } else if (e.st === 3 && e.t > 0.9) e.st = 0;
    if (ghost || e.dead) return true;
    if (spin && hit(spin, e)) {
      sim.kill(e);
      return true;
    }
    if (e.flat! > 0 || !hit({ x: e.x + 0.12, y: e.y, w: e.w - 0.24, h: e.h * 0.85 }, body)) return true;
    if (p.vy < -1 && p.y > e.y + 0.3) {
      // 스펀지는 뛰는 힘을 삼킨다
      e.flat = 1.4;
      e.y = e.y0;
      p.vy = 2;
      sim.ev('flop', { x: cx, y: e.y + 0.4 });
    } else if (e.st === 2 || e.st === 1) sim.hurt(cx, 1, 'foam');
    return true;
  },
};
