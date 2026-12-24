import { K } from '../engine/constants.ts';
import { all, is } from '../engine/find.ts';
import { hit } from '../engine/physics.ts';
import { breakCrate } from '../things/crate.ts';
import { hitBoss } from '../zones/core/boss.ts';
import { blastMini } from '../zones/minis/rules.ts';
import type { SongDef } from './song.ts';

export const echo: SongDef = {
  name: '에코',
  len: 10,
  col: '#5a96f0',
  passive: '스핀한 자리를 메아리가 한 번 더 친다',
  look: '뒤따르는 잔상',
  drop: '재연',
  dropText: '지난 3초의 데키가 나타나 그 길을 다시 달리며 적을 친다',
  dur: 3,
  give: { echo: 0.35 },
  start(sim, d) {
    Object.assign(d, { path: sim.hist.slice(-K.hist), hit: new Set(), dur: 2.2 });
  },
  /** 지난 3초의 데키가 그 길을 다시 달린다 */
  step(sim, d) {
    if (!d.path?.length) return;
    const h = d.path[Math.min(d.path.length - 1, Math.floor((d.t / d.dur) * d.path.length))],
      b = { x: h[0] - 1.6, y: h[1] - 0.4, w: 3.2, h: 2.1 };
    for (const e of [...sim.foes(), ...all(sim.room, 'crate').filter(q => !sim.got(q.id))])
      if (!d.hit!.has(e) && sim.touches(e, b)) {
        d.hit!.add(e);
        if (is(e, 'crate')) breakCrate(sim, e);
        else sim.kill(e);
      }
    if (sim.inBossFight && hit(b, sim.bossBox())) hitBoss(sim, 1);
    if (sim.mini && sim.mini.flash <= 0) blastMini(sim, h[0], h[1] + 0.6, 1.4, 1);
  },
  sound: { notes: [72, 79, 72, 79, 72], fade: true },
  dim: 0.35,
};
