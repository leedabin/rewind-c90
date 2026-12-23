import * as THREE from 'three';
import { Builder, canvas, mesh, tex } from '../../view/kit.ts';
import { deckReel } from '../../view/parts.ts';
import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

/** 메탈 코어: 쇳물, 전자석 기둥, 사슬 */
const build = (o: any) => {
  const { R, G, W, T, X0, X1, Y0, Y1, r, lit, met, glo, anim, runs } = o;
  for (let y = Y0; y < Y1; y++)
    runs(
      X0,
      X1,
      x => W.at(x, y) === T.SPIKE_U,
      (a, b) => {
        glo.box((a + b) / 2, y + 0.1, -1.4, b - a, 0.22, 6, '#ff4a0c', 0);
        for (let i = 0; i < (b - a) * 1.5; i++)
          glo.box(a + 0.3 + R() * (b - a - 0.6), y + 0.22, -3.8 + R() * 4, 0.3 + R() * 0.8, 0.05, 0.2 + R() * 0.3, '#ffc04a', 0);
      },
    );
  fill(o, 3.6, (x, y) => {
    let h = 0;
    while (h < 12 && !o.S(Math.floor(x + 1.6), y + h) && y + h < Y1) h++;
    h -= 0.4;
    if (h < 4) return 1;
    met.cyl(x + 1.6, y + h / 2, -3.3, 0.5, h, 'y', '#3a3032', 14);
    for (let k = 0.7; k < h - 0.5; k += 0.62) {
      const hot = k / h < 0.45;
      (hot ? glo : met).ring(
        x + 1.6,
        y + k,
        -3.3,
        0.82,
        0.2,
        'y',
        hot ? ['#ff5a1c', '#ff7a2c', '#c9320c'][(R() * 3) | 0] : '#8a4a30',
        18,
        6,
      );
    }
    met.box(x + 1.6, y + 0.3, -3.3, 2.6, 0.6, 1.8, '#2b2326', 0.06);
    return 3.6 + R() * 2.4;
  });
  for (let i = 0; i < r.W / 5; i++) {
    const x = X0 + 2 + R() * (r.W - 4),
      l = 2 + R() * 5;
    let y = Y1 - 3;
    if (o.S(Math.floor(x), Math.floor(y - 1))) continue;
    for (let k = 0; k < l / 0.42; k++) {
      y -= 0.42;
      if (o.S(Math.floor(x), Math.floor(y))) break;
      met.ring(x, y, -2.4, 0.16, 0.05, k % 2 ? 'x' : 'z', '#6d5f5c', 8, 5);
    }
    met.box(x, y - 0.35, -2.4, 0.5, 0.4, 0.4, '#4b4346', 0.05);
  }
  for (let i = 0; i < 5; i++) {
    const y = Y0 + r.H * 0.38 + i * 0.5;
    lit.box(X0 + r.W / 2, y, -4.45, r.W - 2, 0.14, 0.2, i % 2 ? '#3a2422' : '#251c1f', 0.02);
  }
  void G;
  void anim;
};

export const stage: Stage = { glowLip: true, decals: ['stripes', 'type4', 'knobs', 'bigvu', 'vu'], build };
