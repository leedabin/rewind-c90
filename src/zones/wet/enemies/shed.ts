import type { EnemyDef } from '../../../engine/types.ts';
import { T } from '../../../engine/constants.ts';

/** 천장에 늘어붙어 있다가 밑을 지나면 떨어진다. st: 0 매달림, 1 떨림, 2 낙하, 3 바닥에 퍼짐, 4 되감겨 오름 */
export const shed: EnemyDef = {
  type: 'shed',
  zone: 'wet',
  size: [1.1, 0.9],
  text: {
    name: '늘어붙이',
    def: '습기를 먹은 접착층이 녹아 헤드에 들러붙는 결함',
    weak: ['spin', 'jump'],
    desc: '제 테이프로 천장에 매달려 있다. 부르르 떨면 떨어진다. 바닥에 퍼져 있는 동안이 기회다.',
    more: '보관고의 녹음은 전부 살아 있었다. 다만 서로 붙어 버려서, 한 사람의 목소리만 골라 들을 수 없었다.',
  },
  step({ sim, e, dt }) {
    const p = sim.p,
      fast = e.hard ? 1.35 : 1,
      dx = p.x - e.x - e.w / 2;
    if (e.st === 0) {
      e.y = e.y0;
      if (e.t > 0.4 && !sim.atDoor && Math.abs(dx) < 1.9 && p.y < e.y && e.y - p.y < 14) {
        e.st = 1;
        e.t = 0;
        sim.ev('ooze', { x: e.x, y: e.y });
      }
    } else if (e.st === 1) {
      if (e.t > 0.42 / fast) {
        e.st = 2;
        e.t = e.vy = 0;
      }
    } else if (e.st === 2) {
      e.vy = Math.max(-19, e.vy - 62 * dt);
      const ny = e.y + e.vy * dt,
        under = sim.W.at(e.x + e.w / 2, ny);
      if (under === T.SPIKE_U || ny < e.room.y + 1.4) {
        e.y = ny;
        if (e.t > 0.3) e.st = 4;
      } else if (under !== T.AIR && under !== T.NOISE) {
        e.y = Math.floor(ny) + 1;
        e.st = 3;
        e.t = e.vy = 0;
        sim.ev('splat', { x: e.x + e.w / 2, y: e.y });
      } else e.y = ny;
    } else if (e.st === 3) {
      if (e.t > 1.7 / fast) e.st = 4;
    } else {
      e.y = Math.min(e.y0, e.y + 4.6 * fast * dt);
      if (e.y >= e.y0) e.st = e.t = 0;
    }
  },
};
