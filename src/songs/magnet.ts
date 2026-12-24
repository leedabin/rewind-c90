import type { SongDef } from './song.ts';

/** 끌어당기는 거리 */
const REACH = 11;

export const magnet: SongDef = {
  name: '자석 발라드',
  len: 8,
  col: '#e06ab4',
  passive: '릴을 끌어온다',
  look: '말굽자석 뿔',
  drop: '대흡인',
  dropText: '주변의 적과 릴을 모조리 끌어와 부순다',
  dur: 1.5,
  give: { pull: 2.8 },
  burst: { pull: REACH },
  step(sim, d) {
    const p = sim.p;
    for (const e of sim.foes()) if (Math.hypot(e.x + e.w / 2 - p.x, e.y + e.h / 2 - p.y - 0.6) < REACH) e.held = true;
    for (const s of sim.shots) if (!s.ref && Math.hypot(s.x - p.x, s.y - p.y) < REACH) s.life = 0;
    if (d.t < d.dur) return;
    for (const e of sim.foes())
      if (e.held) {
        e.held = false;
        sim.kill(e);
        sim.gain(3, e.x, e.y);
      }
  },
  sound: { notes: [76, 72, 69, 64] },
  dim: 0.3,
};
