import * as THREE from 'three';
import { Builder, canvas, mesh, tex } from '../../view/kit.ts';
import { deckReel } from '../../view/parts.ts';
import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

/** 크롬 서버실: 끝없이 늘어선 랙, 0만 뜨는 화면, 세로 형광등 */
const build = (o: any) => {
  const { R, X0, X1, Y1, Y0, r, lit, met, glo, dec, dq } = o;
  for (const [a, b, y] of o.floors)
    for (let x = a + 0.3; x < b - 2; x += 2.35) {
      if (!o.clear(x, y, 2)) continue;
      let h = 0;
      while (h < 11 && !o.S(Math.floor(x + 1), y + h) && !o.S(Math.floor(x), y + h) && y + h < Y1 - 1) h++;
      h = Math.min(h - 0.6, 9.4);
      if (h < 3) continue;
      met.box(x + 1, y + h / 2, -3.7, 2.1, h, 1.4, '#8fb4bd', 0.06);
      for (let k = 0; k * 2 + 2.2 < h; k++) dq(dec, 'rack', x + 0.1, y + 0.2 + k * 2, -2.98, 1.8, 1.9);
      glo.box(x + 2.13, y + h / 2, -3.05, 0.07, h - 0.3, 0.07, '#35e6ff', 0);
      if (R() < 0.35) {
        lit.box(x + 1, y + 2.6, -2.9, 1.9, 0.8, 0.12, '#04141a', 0.04);
        dq(dec, 'zero', x + 0.12, y + 2.3, -2.82, 1.76, 0.6);
      }
    }
  for (let x = X0 + 3; x < X1 - 3; x += 5.5) {
    const y = Y1 - 3.15;
    if (!o.S(Math.floor(x), Math.floor(y))) {
      met.box(x + 1.4, y, -1.6, 3.2, 0.16, 0.6, '#cfe6ea', 0.04);
      glo.box(x + 1.4, y - 0.1, -1.6, 2.9, 0.06, 0.3, '#dffbff', 0);
    }
  }
  for (let i = 0; i < r.W / 5; i++) {
    const x = X0 + 2 + R() * (r.W - 7);
    sag(lit, x, Y1 - 3.1, 3 + R() * 2, 0.8 + R(), -2.5, ['#0b5a6a', '#0f2a35', '#35c9dd'][i % 3], 0.06);
  }
  void Y0;
};

export const stage: Stage = { chrome: true, glowLip: true, decals: ['rack', 'zero', 'ports', 'type2', 'wave', 'bars'], build };
