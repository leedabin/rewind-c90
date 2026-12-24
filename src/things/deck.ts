import type { ThingDef } from './thing.ts';

/** 재생 덱: 앞에 서서 위를 누르면 메뉴가 열린다 */
export const deck: ThingDef<object, { near?: boolean }> = {
  check: 'goal',
  step({ sim, e, inp, ghost }) {
    const p = sim.p;
    e.near = Math.abs(p.x - e.x - 1) < 1.8 && Math.abs(p.y - e.y) < 1.5 && !sim.inBossFight;
    if (e.near && !ghost && inp.useP && p.ground) sim.ev('deckMenu');
  },
};
