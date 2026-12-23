import * as THREE from 'three';
import { Builder, canvas, mesh, tex } from '../../view/kit.ts';
import { deckReel } from '../../view/parts.ts';
import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

/** 릴 샤프트: 벽 전체가 돌아가는 거대한 릴, 수직으로 흐르는 테이프 */
const build = (o: any) => {
  const { R, G, X0, Y0, r, lit, met, glo, anim } = o;
  const put = (x, y, R0, s) => {
    const m = deckReel(R0, '#efe0c0', '#6b3018');
    m.position.set(x, y, -3.7);
    m.scale.z = 4;
    G.add(m);
    anim.push([m, s]);
    lit.ring(x, y, -4, R0 * 1.06, 0.22, 'z', '#f0c63a', 40, 6);
  };
  for (let i = 0; i * 9.6 + 5 < r.H - 2; i++) {
    const y = Y0 + 5.6 + i * 9.6;
    put(X0 + 9.2, y, 4.3, 0.22);
    put(X0 + 20.8, y + 4, 4.3, -0.22);
    for (const [x, dx] of [
      [4.75, 0],
      [25.25, 0],
    ])
      lit.box(X0 + x + dx, y + 2, -3.5, 0.12, 9.6, 0.7, '#7a3a1c', 0.01);
    line(lit, X0 + 11, y + 4.1, X0 + 18.6, y + 7.7, -3.55, 0.3, '#7a3a1c');
    line(lit, X0 + 18.6, y + 0.1, X0 + 11.6, y - 3.4, -3.58, 0.3, '#8c4522');
  }
  for (let y = Y0 + 3; y < Y0 + r.H - 3; y += 3)
    for (const x of [1.6, 28.4]) {
      met.cyl(X0 + x, y, -3.2, 0.35, 0.5, 'z', '#d8cdb8', 14);
      glo.box(X0 + x, y + 1.5, -4.2, 0.4, 0.1, 0.05, '#ffe169', 0);
    }
  void R;
};

export const stage: Stage = { decals: ['reel', 'type3', 'tapes', 'reel', 'arrow'], build };
