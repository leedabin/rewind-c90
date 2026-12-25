import type { EnemyDef } from '../../../engine/types.ts';
import { T } from '../../../engine/constants.ts';
import { clamp } from '../../../engine/physics.ts';

/** st 0: 듣는다, 1: 겨눈다, 2: 떨어진다, 3: 바닥에 박혔다, 4: 줄을 감아 올라간다. loud: 바늘 */
interface State {
  loud?: number;
}
/** 들을 수 있는 거리와, 제자리에서 움직일 수 있는 거리 */
const EAR = 9;
export const boom: EnemyDef<State> = {
  zone: 'anechoic',
  size: [1.1, 1.1],
  text: {
    name: '붐 마이크',
    def: '천장 레일에 매달려 소리를 따라다니는 마이크',
    weak: ['spin', 'jump'],
    desc: '발소리와 뛰는 소리를 듣고 머리 위로 와서 떨어진다. 가만히 서 있으면 놓친다. 박힌 동안 친다.',
    more: '마지막 녹음표에는 “현장음: 복도, 뚜벅뚜벅”이라고 적혀 있었다. 옆에 누가 그림을 그려 놓았다. 목도리를 한 네모다.',
  },
  step({ sim, e, dt, ghost, spin }) {
    const p = sim.p,
      cx = e.x + e.w / 2,
      d = p.x - cx;
    e.loud ??= 0;
    if (e.st === 0) {
      const near = Math.abs(d) < EAR && p.y < e.y + 1 && p.y > e.y - 11 && !sim.atDoor,
        noisy = !ghost && (Math.abs(p.vx) > 2.5 || !p.ground || !!spin);
      e.loud = clamp(e.loud + (near && noisy ? dt * 1.1 : -dt * 0.9), 0, 1);
      if (near && e.loud > 0.2) e.x = clamp(e.x + clamp(d * 4, -7, 7) * e.loud * dt, e.x0 - EAR, e.x0 + EAR);
      else e.x += clamp(e.x0 - e.x, -2 * dt, 2 * dt);
      if (e.loud >= 1 && Math.abs(d) < 1.3) {
        e.st = 1;
        e.t = 0;
        sim.ev('clickOn', { x: cx, y: e.y });
      }
    } else if (e.st === 1) {
      if (e.t > 0.42) {
        e.st = 2;
        e.vy = 0;
      }
    } else if (e.st === 2) {
      e.vy = Math.max(-30, e.vy - 120 * dt);
      e.y += e.vy * dt;
      const floor = [e.x + 0.1, cx, e.x + e.w - 0.1].some(x => sim.W.at(x, e.y) === T.SOLID);
      if (floor || e.y < e.room.y + 0.5) {
        e.y = floor ? Math.floor(e.y) + 1 : e.y;
        e.st = 3;
        e.t = e.loud = 0;
        sim.ev('slam', { x: cx, y: e.y });
      }
    } else if (e.st === 3) {
      if (e.t > 1.5) e.st = 4;
    } else {
      e.y = Math.min(e.y0, e.y + 4.5 * dt);
      if (e.y >= e.y0) e.st = 0;
    }
  },
};
