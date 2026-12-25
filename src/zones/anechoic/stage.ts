import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

/** 무향 녹음실: 벽을 뒤덮은 흡음 쐐기, 덮개를 씌운 기계, 아무도 앉지 않은 의자와 켜 둔 마이크 */
const FOAM = ['#4b5066', '#5a6078', '#444960'];
const build = (o: any) => {
  const { R, X0, X1, Y0, Y1, r, lit, met, glo, dec, dq, S, runs, WALL } = o;
  // 벽의 쐐기. 한 칸은 세로로, 옆 칸은 가로로 결을 엇갈려 붙인다
  const C = 2.5,
    glass = (x: number, y: number) =>
      r.windows.some(([a, b, w, h]) => x > X0 + a - 1.6 && x < X0 + a + w + 1.6 && y > Y0 + b - 1.6 && y < Y0 + b + h + 1.6);
  for (let j = 0; Y0 + 3 + j * C < Y1 - 2.5; j++)
    for (let i = 0; X0 + 1 + i * C < X1 - 1; i++) {
      const x = X0 + 1 + (i + 0.5) * C,
        y = Y0 + 3 + (j + 0.5) * C;
      if (glass(x, y) || S(Math.floor(x), Math.floor(y)) || R() < 0.05) continue;
      const c = FOAM[(R() * 3) | 0];
      for (let k = 0; k < 3; k++) {
        const u = (k - 1) * (C / 3);
        if ((i + j) % 2) lit.cyl(x + u, y, WALL + 0.35, 0.46, C - 0.12, 'y', c, 4);
        else lit.cyl(x, y + u, WALL + 0.35, 0.46, C - 0.12, 'x', c, 4);
      }
    }
  const mic = (x: number, y: number, h: number, z: number, lean: number) => {
    for (const a of [0, 2.1, 4.2]) line(met, x, y + 0.3, x + Math.cos(a) * 0.5, y + 0.02, z + Math.sin(a) * 0.3, 0.035, '#8d95aa');
    met.cyl(x, y + h / 2, z, 0.045, h, 'y', '#aab2c8', 8);
    line(met, x, y + h, x + lean, y + h + 0.5, z, 0.04, '#8d95aa');
    lit.ball(x + lean * 1.12, y + h + 0.58, z, 0.2, 0.24, 0.2, '#22252f', 12);
    met.cyl(x + lean, y + h + 0.48, z, 0.1, 0.16, 'y', '#c3cfee', 12);
  };
  const woods = r.id === 'mics';
  fill(o, woods ? 1 : 3.2, (x: number, y: number, left: number) => {
    const k = R();
    if (woods && k < 0.8) {
      // 숲: 키가 제각각인 마이크 줄기
      for (let i = 0; i < 3; i++) mic(x + i * 0.75 + R() * 0.3, y, 1.6 + R() * 3.4, -3.6 + R() * 1.9, (R() - 0.5) * 1.1);
      return 2.2;
    }
    if (k < 0.16 || left < 3.4) {
      // 바닥에 쌓아 둔 쐐기. 살아 있는 것과 똑같이 생겼다
      for (let i = 0; i < 2; i++)
        for (let q = 0; q < 2; q++)
          lit.cyl(x + 0.37 + i * 0.7, y + 0.5, -2.75 + q * 0.8, 0.5, 0.56, 'y', (i + q) % 2 ? '#8a93b0' : '#737c98', 4, 0.06);
      lit.box(x + 0.72, y + 0.12, -2.3, 1.4, 0.24, 1.7, '#59617c', 0.04);
      return 1.6;
    }
    if (k < 0.52) {
      // 보면대와 접이의자
      mic(x + 0.4, y, 2.2, -2.6, 0.7);
      met.cyl(x + 2, y + 0.7, -2.7, 0.04, 1.4, 'y', '#8d95aa', 8);
      lit.box(x + 2, y + 1.6, -2.7, 0.95, 0.66, 0.05, '#22252f', 0.02);
      lit.box(x + 2, y + 1.62, -2.66, 0.7, 0.5, 0.02, '#eef2ff', 0);
      lit.box(x + 3.2, y + 0.62, -2.8, 0.75, 0.08, 0.7, '#5d6fa8', 0.03);
      lit.box(x + 3.5, y + 1.1, -2.8, 0.08, 0.75, 0.7, '#5d6fa8', 0.03);
      for (const a of [2.9, 3.5]) line(met, x + a, y, x + 6.4 - a, y + 0.6, -2.5, 0.035, '#aab2c8');
      return 3.8;
    }
    if (k < 0.78) {
      // 바퀴 달린 릴 녹음기. 하얀 천을 덮어 두었다
      lit.box(x + 1.2, y + 0.75, -3, 2.1, 1.1, 1.1, '#3a3f50', 0.07);
      lit.box(x + 1.2, y + 1.7, -3.2, 2.2, 0.9, 0.9, '#d9deea', 0.16);
      lit.box(x + 1.2, y + 1.38, -2.72, 2.24, 0.34, 0.1, '#c3c9d8', 0.06);
      for (const a of [0.4, 2]) met.cyl(x + a, y + 0.14, -2.6, 0.14, 0.12, 'z', '#8d95aa', 12);
      glo.box(x + 0.45, y + 0.9, -2.43, 0.12, 0.12, 0.03, '#ff5a4a', 0);
      dq(dec, 'vu', x + 1.35, y + 0.85, -2.43, 1, 0.5);
      return 2.6;
    }
    // 창 없는 가림막
    lit.box(x + 1.5, y + 1.7, -3.3, 2.9, 3, 0.3, '#5d6580', 0.08);
    for (let i = 0; i < 6; i++) lit.cyl(x + 0.3 + i * 0.48, y + 1.7, -3.08, 0.2, 2.7, 'y', FOAM[i % 2], 4);
    for (const a of [0.3, 2.7]) lit.box(x + a, y + 0.1, -3.2, 0.5, 0.2, 1, '#22252f', 0.04);
    return 3.2;
  });
  // 천장에서 내려온 흡음판과 마이크 줄
  for (let y = Y0 + 4; y < Y1; y++)
    runs(
      X0,
      X1,
      (x: number) => S(x, y) && !S(x, y - 1) && !S(x, y - 2) && !S(x, y - 3) && !S(x, y - 4),
      (a: number, b: number) => {
        for (let x = a + 1; x < b - 1; x += 2.2 + R() * 2) {
          if (R() < 0.45) lit.box(x, y - 0.85, -3.4, 0.22, 1.7, 1.8, FOAM[(R() * 3) | 0], 0.05);
          else if (R() < 0.4) {
            const len = 1 + R() * 2.4;
            line(met, x, y, x, y - len, -2.8, 0.025, '#22252f');
            lit.ball(x, y - len - 0.2, -2.8, 0.17, 0.24, 0.17, '#8b91a3', 10);
          }
        }
        if (b - a > 9) sag(lit, a + 1.5, y - 0.05, Math.min(7, b - a - 3), 0.7, -3, '#1b1d26', 0.05);
      },
    );
};

export const stage: Stage = { decals: ['vu'], build };
