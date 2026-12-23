import * as THREE from 'three';
import { Builder, canvas, mesh, tex } from '../../view/kit.ts';
import { deckReel } from '../../view/parts.ts';
import { fill, line, sag, type Stage } from '../../view/stagekit.ts';

const TAU = Math.PI * 2;
/** 안테나 외벽: 벽 없는 우주. 등 뒤로 방송국 자체, 거대한 카세트가 보인다 */
let faceT;
const faceTex = () =>
  (faceT ??= tex(
    canvas(1024, 256, g => {
      g.fillStyle = '#fff4da';
      g.fillRect(0, 0, 1024, 256);
      g.fillStyle = '#e2622b';
      g.fillRect(0, 0, 1024, 58);
      g.fillStyle = '#e7ab3c';
      g.fillRect(0, 58, 1024, 26);
      g.fillStyle = '#1f9f97';
      g.fillRect(0, 84, 1024, 16);
      g.fillStyle = '#2a1a17';
      g.font = '104px Michroma, sans-serif';
      g.textBaseline = 'middle';
      g.fillText('A', 44, 180);
      g.textAlign = 'right';
      g.fillText('C-90', 980, 180);
    }),
  ));
const mast = (o, x, y, h) => {
  const { met, glo, lit } = o;
  met.cyl(x, y + h / 2, -2.6, 0.09, h, 'y', '#8b86a0', 8);
  for (let k = 1; k < h; k += 1.1) met.box(x, y + k, -2.6, 0.9 - (k / h) * 0.6, 0.07, 0.07, '#cfccc6', 0.01);
  glo.ball(x, y + h + 0.1, -2.6, 0.16, 0.16, 0.16, '#ff4a36', 8);
  for (const s of [-1, 1]) line(lit, x, y + h * 0.85, x + s * h * 0.4, y, -2.7, 0.02, '#8b86a0');
};
const dishAt = (o, x, y, s, a) => {
  const g = new THREE.Group(),
    b = new Builder(),
    N = 28;
  for (let i = 0; i < N; i++)
    for (let k = 0; k < 5; k++) {
      const P = (u, v) => [(Math.cos((u / N) * TAU) * v) / 5, (v / 5) ** 2 * 0.42, (Math.sin((u / N) * TAU) * v) / 5],
        c = k === 4 ? '#e2622b' : i % 4 === 0 ? '#b7b3c4' : '#efece6';
      b.quad(P(i, k), P(i, k + 1), P(i + 1, k + 1), P(i + 1, k), c);
      b.quad(P(i + 1, k), P(i + 1, k + 1), P(i, k + 1), P(i, k), '#8b86a0');
    }
  for (let i = 0; i < 3; i++) {
    const t = (i / 3) * TAU + 0.5;
    b.cyl(Math.cos(t) * 0.2, 0.42, Math.sin(t) * 0.2, 0.015, 0.6, 'y', '#cfccc6', 5);
  }
  b.ball(0, 0.74, 0, 0.09, 0.09, 0.09, '#e2622b', 8);
  g.add(mesh(b));
  g.scale.setScalar(s);
  g.position.set(x, y, -3.4 - s * 0.3);
  g.rotation.set(0.55, 0, a);
  o.G.add(g);
  o.met.cyl(x, y - s * 0.28, -3.4 - s * 0.3, 0.16 * Math.sqrt(s), s * 0.9, 'y', '#8b86a0', 10);
  return g;
};
const build = (o: any) => {
  const { G, R, X0, X1, Y0, Y1, r, anim, met, glo } = o;
  if (r.id === 'hull') {
    // 방송국의 옆면: 카세트 껍데기, 라벨, 두 개의 릴 창
    const b = new Builder(),
      cx = X0 + r.W / 2,
      z = -15,
      H = 15,
      y = Y0 + 1.2;
    b.box(cx, y, z, r.W + 8, H, 1.6, '#6d6280', 0.5).box(cx, y - 0.4, z + 0.9, 34, 7.4, 0.3, '#17121f', 1.2);
    for (const [sx, sy] of [
      [-1, 1],
      [1, 1],
    ])
      b.cyl(cx + sx * (r.W / 2 + 2), y + sy * 6, z + 0.9, 0.8, 0.3, 'z', '#8d8073', 14);
    G.add(mesh(b));
    for (const s of [-1, 1]) {
      const m = deckReel(5.6, '#8f86a6', '#3a2030');
      m.position.set(cx + s * 10, y - 0.4, z + 1.6);
      m.scale.z = 2.4;
      G.add(m);
      anim.push([m, 0.14]);
    }
    const f = new THREE.Mesh(
      new THREE.PlaneGeometry(r.W - 6, 3),
      new THREE.MeshStandardMaterial({ map: faceTex(), roughness: 0.8, color: '#7d7296' }),
    );
    f.position.set(cx, y + 5.3, z + 0.86);
    G.add(f);
  }
  if (r.id === 'dish') {
    const g = dishAt(o, X0 + 15, Y0 + 14, 11, 0.16);
    g.position.z = -12;
    for (let i = 0; i < 4; i++) met.cyl(X0 + 15 + (i % 2 ? 1 : -1) * 2, Y0 + 6, -11 - (i >> 1) * 3, 0.3, 15, 'y', '#8b86a0', 8);
  }
  fill(o, 3, (x, y) => {
    const k = R();
    if (k < 0.5) {
      dishAt(o, x + 1.3, y + 1.7 + R(), 1.5, (R() - 0.5) * 0.8);
      return 3;
    }
    if (k < 0.85) {
      mast(o, x + 0.8, y, 4 + R() * 4);
      return 2;
    }
    for (let i = 0; i < 3; i++) {
      met.box(x + 0.8 + i * 1.5, y + 1.6, -3, 1.35, 2.2, 0.1, '#2b2f7a', 0.02);
      glo.box(x + 0.8 + i * 1.5, y + 1.6, -2.93, 1.2, 0.03, 0.02, '#8f9cff', 0);
      glo.box(x + 0.8 + i * 1.5, y + 2.2, -2.93, 1.2, 0.03, 0.02, '#5a66d8', 0);
    }
    met.cyl(x + 2.3, y + 0.3, -3, 0.08, 0.8, 'y', '#8b86a0', 6);
    return 5;
  });
  void X1;
  void Y1;
};

export const stage: Stage = { open: true, decals: ['type5', 'lamp', 'buttons', 'slot'], build };
