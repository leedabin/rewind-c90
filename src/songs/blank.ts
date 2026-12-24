import type { SongDef } from './song.ts';

export const blank: SongDef = {
  name: '공테이프',
  len: 4,
  col: '#cfc8bb',
  passive: '되감기 테이프를 덜 쓴다',
  look: '하얀 목도리',
  drop: '덮어쓰기',
  dropText: '체력 1칸과 되감기 테이프를 채운다',
  dur: 0.4,
  give: { rewind: 0.65 },
  whiteScarf: true,
  start(sim) {
    const p = sim.p;
    p.tape = 100;
    if (p.hp < sim.maxHp) {
      p.hp++;
      sim.ev('heal', { why: 'blank' });
    }
    p.inv = Math.max(p.inv, 1.5);
  },
  sound: { notes: [96] },
};
