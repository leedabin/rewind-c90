/** 닿으면 주워서 간직하는 물건들. 저장 이름에 자리가 들어가지 않으므로 방을 고쳐도 다시 나타나지 않는다. */
import type { Ent, ModId, SongId } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

const at = (e: Ent) => ({ x: e.x + 0.4, y: e.y + 0.6 });

/** 녹음. n: story/logs.ts의 순서 */
export const log: ThingDef<{ n: number }> = {
  check: 'goal',
  id: o => `log:${o.n}`,
  take: (sim, e) => sim.ev('log', { n: e.n, ...at(e) }),
};
/** 부치지 못한 소포. n: story/parcels.ts의 순서 */
export const parcel: ThingDef<{ n: number }> = {
  check: 'goal',
  id: o => `parcel:${o.n}`,
  take: (sim, e) => sim.ev('parcel', { n: e.n, ...at(e) }),
};
/** 믹스테이프에 끼우는 곡 */
export const track: ThingDef<{ k: SongId }> = {
  check: 'goal',
  id: o => `track:${o.k}`,
  take(sim, e) {
    sim.save.mix.own[e.k] = 1;
    if (!sim.has(e.k)) sim.mixToggle(e.k);
    sim.ev('gotTrack', { k: e.k, ...at(e) });
  },
};
/** 메뉴 기능이 되는 장치 */
export const mod: ThingDef<{ k: ModId }> = {
  check: 'goal',
  id: o => `mod:${o.k}`,
  take(sim, e) {
    sim.save.mods[e.k] = 1;
    if (e.k === 'mixer') {
      sim.save.mix.own.up = 1;
      if (!sim.has('up')) sim.mixToggle('up');
    }
    sim.ev('mod', { k: e.k, ...at(e) });
  },
};
/** 배터리 칸: 최대 체력 +1 */
export const cell: ThingDef<{ key: string }> = {
  check: 'goal',
  id: o => `cell:${o.key}`,
  take(sim, e) {
    sim.save.cells++;
    sim.p.hp = sim.maxHp;
    sim.ev('cell', at(e));
  },
};
/** 테이프 연장: 곡을 30분 더 끼운다 */
export const spool: ThingDef<{ key: string }> = {
  check: 'goal',
  id: o => `spool:${o.key}`,
  take(sim, e) {
    sim.save.mix.cap = Math.min(90, sim.save.mix.cap + 30);
    sim.ev('spool', at(e));
  },
};
/** 목도리: 되감는 시간 +1초 */
export const scarf: ThingDef<{ key: string }> = {
  check: 'goal',
  id: o => `scarf:${o.key}`,
  take(sim, e) {
    sim.save.scarf++;
    sim.ev('scarf', at(e));
  },
};
