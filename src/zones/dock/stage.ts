import * as THREE from 'three';
import { Builder, canvas, mesh, tex } from '../../view/kit.ts';
import { deckReel } from '../../view/parts.ts';
import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

/** 하역 갑판: 화물 컨테이너, 천장 크레인, 매달린 짐 */
const build = (o: any) => {
  const { R, X0, X1, Y1, r, lit, met, dec, dq, col, P } = o;
  fill(o, 5, (x, y, left) => {
    if (R() < 0.25 || left < 5.4) {
      lit.box(x + 0.8, y + 0.5, -3, 1.4, 1, 1.2, '#b98a4e', 0.06);
      lit.box(x + 0.8, y + 0.5, -2.38, 1.44, 0.16, 0.04, '#5a3828', 0.01);
      if (R() < 0.6) lit.box(x + 0.9, y + 1.35, -3.1, 1, 0.7, 1, '#cbb48a', 0.05);
      return 1.6;
    }
    const n = 1 + ((R() * 2.4) | 0),
      cs = ['#c9502a', '#d99a2e', '#1f8a83', '#8c3a2b', '#b7a27a'];
    for (let i = 0; i < n; i++) {
      const ox = (R() - 0.5) * 0.8,
        c = col(cs[(R() * 5) | 0], '#2a1712', 0.42), // 배경이다. 밟을 수 있는 것보다 어두워야 헷갈리지 않는다
        yy = y + i * 2.35;
      if (o.S(Math.floor(x + 2), Math.floor(yy + 2.5))) break;
      lit.box(x + 2.4 + ox, yy + 1.15, -3.2, 4.7, 2.3, 1.9, c, 0.08);
      for (let k = 0; k < 9; k++) lit.box(x + 0.4 + ox + k * 0.5, yy + 1.15, -2.23, 0.2, 1.9, 0.08, col(c, '#1c0f0a', 0.22), 0.02);
      if (R() < 0.55) dq(dec, 'cargo', x + 1.4 + ox, yy + 0.5, -2.17, 2, 1.35);
    }
    return 5;
  });
  const ry = Y1 - 3.45;
  lit.box(X0 + r.W / 2, ry, -2.6, r.W - 2, 0.36, 0.5, '#d99a2e', 0.04);
  lit.box(X0 + r.W / 2, ry - 0.28, -2.6, r.W - 2, 0.12, 0.7, '#5a3828', 0.02); // 천장 레일
  for (let x = X0 + 6 + R() * 3; x < X1 - 5; x += 9 + R() * 5) {
    const l = 1.6 + R() * 2,
      y = ry - 0.4 - l;
    if (o.S(Math.floor(x), Math.floor(y - 1.8)) || o.S(Math.floor(x), Math.floor(y))) continue;
    lit.box(x, ry - 0.3, -2.6, 1.5, 0.5, 1, '#3a2620', 0.06);
    met.cyl(x, ry - 0.4 - l / 2, -2.6, 0.05, l, 'y', '#8d8073', 6);
    lit.box(x, y - 0.1, -2.6, 0.5, 0.4, 0.4, '#e2622b', 0.05);
    if (R() < 0.65) {
      lit.box(x, y - 1.1, -2.6, 1.9, 1.35, 1.2, ['#e6d6b2', '#1f8a83', '#c9502a'][(R() * 3) | 0], 0.08);
      dq(dec, 'cassette', x - 0.8, y - 1.65, -1.97, 1.6, 1.07);
      line(lit, x - 0.8, y - 0.45, x, y, -2.2, 0.04, '#2a1a17');
      line(lit, x + 0.8, y - 0.45, x, y, -2.2, 0.04, '#2a1a17');
    }
  }
};

export const stage: Stage = { band: true, decals: ['cargo', 'label', 'stripes', 'warn', 'arrow', 'type1', 'cargo', 'lamp'], build };
