import type { SongDef } from './song.ts';

export const bass: SongDef = {
  name: '헤비 베이스',
  len: 10,
  col: '#e2622b',
  passive: '스핀이 넓어진다',
  look: '어깨 스피커',
  drop: '저음 폭발',
  dropText: '충격파가 세 번 퍼진다. 단단한 적도 부순다',
  dur: 1,
  give: { spin: 1.25 },
  step(sim, d) {
    if (d.n >= 3 || d.t < d.n * 0.32) return;
    d.n++;
    const { x, y } = sim.p,
      r = 4.5 + d.n * 1.6;
    sim.ev('wave', { x, y: y + 0.6, r });
    sim.blast(x, y + 0.6, r, 2);
  },
  sound: { notes: [36, 36, 43], long: 0.5, gap: 0.3 },
};
