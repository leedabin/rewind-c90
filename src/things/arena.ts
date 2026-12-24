import { startMini } from '../zones/minis/rules.ts';
import type { Ent, EnemyName } from '../engine/types.ts';
import { all, one } from '../engine/find.ts';
import type { ThingDef } from './thing.ts';

/** x1~x2에 들어서면 방의 문이 닫히고 waves의 적이 차례로 나온다. 마지막은 arena가 key인 중간보스 */
interface Opts {
  key: string;
  x1: number;
  x2: number;
  waves: [type: EnemyName, x: number, y: number][][];
}
interface State {
  on: boolean;
  wave: number;
  mobs: Ent[];
}
export const arena: ThingDef<Opts, State> = {
  check: 'soft',
  enter(_, e) {
    e.on = false;
    e.wave = -1;
    e.mobs = [];
  },
  step({ sim, e, r }) {
    if (sim.got('arena:' + e.key)) return;
    const doors = all(r, 'door'),
      mini = () => one(r, 'mini', q => q.arena === e.key),
      p = sim.p;
    if (!e.on) {
      if (p.x <= r.x + e.x1 || p.x >= r.x + e.x2 || !p.ground) return;
      // 중간보스를 한 번 본 뒤로는 앞의 결함들을 다시 치우지 않아도 된다
      const m = mini();
      Object.assign(e, { on: true, wave: m && sim.save.seen['mini:' + m.k] ? e.waves.length - 1 : -1, mobs: [] });
      for (const d of doors) {
        d.closed = true;
        d.openT = 0;
      }
      sim.ev('lock');
      return;
    }
    if (!e.mobs.every(m => m.dead)) return;
    e.wave++;
    if (e.wave >= e.waves.length) {
      // 마지막은 중간보스. 쓰러뜨려야 격벽이 열린다
      const m = mini();
      if (m && !m.dead) {
        e.wave = e.waves.length - 1;
        startMini(sim, m);
        return;
      }
      sim.save.got['arena:' + e.key] = 1;
      e.on = false;
      sim.live = [];
      for (const d of doors) d.closed = false;
      sim.ev('unlock');
      return;
    }
    e.mobs = e.waves[e.wave].map(([type, x, y], i) => {
      const m = { type, x: r.x + x, y: r.y + y, id: `wave:${e.wave}:${i}` } as Ent;
      sim.initEnt(m, r);
      sim.ev('spawn', { x: m.x + 0.5, y: m.y + 0.5 });
      return m;
    });
    sim.live = e.mobs;
    p.inv = Math.max(p.inv, 0.5);
  },
};
