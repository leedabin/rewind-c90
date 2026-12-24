import { PH } from '../engine/constants.ts';
import { all } from '../engine/find.ts';
import { hit } from '../engine/physics.ts';
import { breakCrate } from '../things/crate.ts';
import type { SongDef } from './song.ts';

export const up: SongDef = {
  name: '업템포',
  len: 8,
  col: '#e7ab3c',
  passive: '더 빨리 달린다',
  look: '발뒤꿈치 모터',
  drop: '배속 질주',
  dropText: '5초 동안 폭주한다. 부딪힌 적과 상자가 부서진다',
  dur: 5,
  give: { run: 1.12 },
  burst: { run: 1.45, safe: true, ram: true },
  step(sim) {
    const p = sim.p,
      b = { x: p.x - 0.8, y: p.y, w: 1.6, h: PH };
    p.inv = Math.max(p.inv, 0.1);
    for (const e of all(sim.room, 'crate')) if (!sim.got(e.id) && hit(b, e)) breakCrate(sim, e);
  },
  sound: { notes: [72, 76, 79, 84, 88] },
  dim: 0.22,
};
