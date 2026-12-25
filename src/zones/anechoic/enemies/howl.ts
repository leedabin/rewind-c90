import type { EnemyDef, Shot } from '../../../engine/types.ts';
import { crestAt } from '../../../things/horn.ts';

/** 소리의 마루를 쏜다. 그냥 두면 다치고, 멈추면 디딘다. out: 쏜 것 */
interface State {
  out?: Shot[];
}
export const HOWL_W = 2.2;
export const howl: EnemyDef<State> = {
  zone: 'anechoic',
  size: [1.2, 1.2],
  clear: 13,
  text: {
    name: '하울링',
    def: '제 소리를 다시 듣고 소리치는 스피커',
    weak: ['spin', 'jump', 'rew'],
    desc: '가로로 긴 소리를 쏜다. 휘두르면 돌려보내고, 멈추면 발판이 된다. 밟고 올라가 친다.',
    more: '마이크와 스피커를 마주 보게 두면 생긴다. 서로 하고 싶은 말이 있었던 모양이다. 순서를 정해 줬다.',
  },
  step({ sim, e, dt, ghost }) {
    const p = sim.p,
      cx = e.x + e.w / 2;
    e.y = e.y0 + Math.sin(sim.t * 1.8 + e.x0) * 0.3;
    e.out = (e.out ?? []).filter(s => sim.shots.includes(s));
    if (!e.st) e.dir = p.x < cx ? -1 : 1;
    const dx = Math.abs(p.x - cx);
    if (!e.st && e.t > 1.9 && dx < 15 && Math.abs(p.y - e.y) < 6 && !sim.atDoor && !ghost) {
      e.st = 1;
      e.t = 0;
      sim.ev('screech', { x: cx, y: e.y + 0.6 });
    } else if (e.st === 1 && e.t > 0.6) {
      e.st = e.t = 0;
      const x = cx + e.dir * 1.4,
        y = e.y0 + 0.4,
        s: Shot = {
          x,
          y,
          vx: e.dir * 6.5,
          vy: 0,
          ox: cx,
          oy: e.y0 + 0.6,
          life: 2.6,
          crest: crestAt(e.id + '~' + sim.t.toFixed(2), x, y, HOWL_W),
        };
      sim.shots.push(s);
      e.out.push(s);
    }
    void dt;
  },
};
