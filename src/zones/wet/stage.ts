import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

/** 습식 보관고: 불어 터진 나무 서가, 천장에서 덩굴처럼 늘어진 테이프, 녹슨 배관, 버섯 */
const build = (o: any) => {
  const { R, X0, X1, Y0, Y1, r, lit, met, glo, dec, dq, S, runs, col } = o;
  // 나무 서가
  fill(o, 4, (x, y, left) => {
    let h = 0;
    while (h < 8 && !S(Math.floor(x + 1), y + h) && !S(Math.floor(x + 3), y + h) && y + h < Y1 - 3) h++;
    if (left < 4.4 || h < 4 || R() < 0.22) {
      // 양동이와 버섯
      lit.cyl(x + 0.6, y + 0.35, -2.4, 0.38, 0.7, 'y', '#6d7f7c', 14);
      lit.cyl(x + 0.6, y + 0.68, -2.4, 0.33, 0.06, 'y', '#9be0c8', 14);
      mush(x + 1.5, y, -2.2, 0.8 + R() * 0.5);
      return 1.8;
    }
    const lv = Math.min(4, Math.floor((h - 0.6) / 1.75)),
      H = lv * 1.75 + 0.3,
      lean = (R() - 0.5) * 0.16;
    for (const px of [0.1, 3.9]) lit.box(x + px + lean, y + H / 2, -3.5, 0.22, H, 1.3, '#5d4a33', 0.04);
    for (let k = 0; k <= lv; k++) {
      const yy = y + 0.12 + k * 1.75;
      lit.box(x + 2 + lean, yy, -3.5, 4, 0.18, 1.4, '#75603f', 0.03);
      if (k === lv) break;
      for (let i = 0; i < 9; i++) {
        if (R() < 0.18) continue;
        const c = ['#b9a884', '#7d9a80', '#a8603c', '#d3c79d', '#5f7f86'][(R() * 5) | 0],
          hh = 1 + R() * 0.3,
          px = x + 0.42 + i * 0.39 + lean;
        lit.box(px, yy + 0.09 + hh / 2, -3.35, 0.33, hh, 0.95, col(c, '#26331f', R() * 0.45), 0.03);
        lit.box(px, yy + 0.35, -2.86, 0.24, 0.2, 0.02, '#efe6c4', 0);
      }
      if (R() < 0.5) sag(lit, x + 0.6 + R() * 1.4, yy + 0.1, 0.9 + R(), 0.8 + R() * 0.8, -2.75, '#5b2d18', 0.05);
    }
    if (R() < 0.6) mush(x + 0.8 + R() * 2.4, y + H - 0.05, -3.2, 0.6 + R() * 0.4);
    return 4.2;
  });
  function mush(x: number, y: number, z: number, s: number) {
    for (const [dx, k] of [
      [0, 1],
      [0.42, 0.62],
      [-0.36, 0.5],
    ]) {
      lit.cyl(x + dx * s, y + 0.25 * k * s, z, 0.07 * s, 0.5 * k * s, 'y', '#e6ecd0', 8);
      lit.ball(x + dx * s, y + 0.5 * k * s, z, 0.32 * k * s, 0.2 * k * s, 0.32 * k * s, '#d8713c', 12);
      glo.ball(x + dx * s, y + 0.44 * k * s, z + 0.18 * k * s, 0.06 * s, 0.05 * s, 0.05, '#d8ff7a', 6);
    }
  }
  // 천장 아래로 늘어진 테이프 덩굴
  for (let y = Y0 + 4; y < Y1; y++)
    runs(
      X0,
      X1,
      (x: number) => S(x, y) && !S(x, y - 1) && !S(x, y - 2) && !S(x, y - 3),
      (a: number, b: number) => {
        for (let x = a + 0.4 + R(); x < b - 0.3; x += 0.7 + R() * 1.9) {
          const len = 0.6 + R() * R() * 4.2,
            z = -3.8 + R() * 2.4,
            c = ['#4a2412', '#6b3018', '#3c2416', '#7a4a22'][(R() * 4) | 0];
          let px = x,
            py = y;
          for (let k = 1; k <= 6; k++) {
            const nx = x + Math.sin(k * 0.9 + x) * 0.12 * k * 0.4,
              ny = y - (len * k) / 6;
            line(lit, px, py, nx, ny, z, 0.055, c);
            px = nx;
            py = ny;
          }
          if (R() < 0.16) {
            lit.box(px, py - 0.25, z, 0.62, 0.42, 0.12, '#cfc49c', 0.03);
            lit.box(px, py - 0.25, z + 0.07, 0.4, 0.16, 0.02, '#4f7a4a', 0);
          }
        }
      },
    );
  // 녹슨 배관
  const py = Y1 - 3.7;
  for (let x = X0 + 1; x < X1 - 1; x += 4) {
    if (S(Math.floor(x + 2), Math.floor(py))) continue;
    met.cyl(x + 2, py, -3.4, 0.24, 4, 'x', '#8a6a3c', 12);
    met.cyl(x + 0.05, py, -3.4, 0.32, 0.3, 'x', '#b98a4e', 12);
    if (R() < 0.4) met.cyl(x + 2.6, py - 1, -3.4, 0.13, 2, 'y', '#6f8f7a', 10);
    if (R() < 0.35) dq(dec, 'warn', x + 1.2, py + 0.4, -3.1, 0.6, 0.6);
  }
  // 온실 유리로 드는 빛
  for (const [a, b, w, h] of r.windows) {
    for (let i = 0; i < w; i += 1.5) lit.box(X0 + a + i, Y0 + b + h / 2, o.WALL - 0.1, 0.07, h, 0.1, '#7f9a72', 0);
    for (let j = 1.5; j < h; j += 1.5) lit.box(X0 + a + w / 2, Y0 + b + j, o.WALL - 0.1, w, 0.07, 0.1, '#7f9a72', 0);
    for (let i = 0; i < 4; i++) {
      const x = X0 + a + R() * (w - 1);
      lit.ball(x, Y0 + b + 0.3, o.WALL + 0.5, 0.7 + R() * 0.5, 0.5 + R() * 0.5, 0.3, '#4f7a3c', 8);
    }
  }
};

export const stage: Stage = { water: true, decals: ['tapes', 'label', 'reel', 'cassette', 'type4', 'warn'], build };
