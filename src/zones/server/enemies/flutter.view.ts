import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const flutterView: View = ({ e, g, sim }) => {
  const m = B();
  m.box(0, 0, 0, 0.74, 0.46, 0.2, '#26363a', 0.05)
    .box(0, 0.02, 0.1, 0.62, 0.26, 0.03, '#fff4da', 0.02)
    .box(0, 0.08, 0.115, 0.62, 0.07, 0.02, '#e2622b', 0.01);
  const ey = B();
  for (const x of [-0.15, 0.15]) ey.cyl(x, -0.02, 0.13, 0.075, 0.03, 'z', '#ff5a3c', 10);
  const wg = [-1, 1].map(s => {
    const w = B();
    for (let i = 0; i < 4; i++)
      w.quad(
        [0, -0.12 + i * 0.02, -0.05],
        [s * (0.75 - i * 0.08), 0.1 + i * 0.13, -0.05],
        [s * (0.75 - i * 0.08), 0.2 + i * 0.13, -0.05],
        [0, 0.0 + i * 0.02, -0.05],
        i % 2 ? '#8c3a1c' : '#5b2511',
      );
    const q = new THREE.Mesh(
      w.geo(),
      new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.25, metalness: 0.4, emissive: '#2a0d04' }),
    );
    q.position.x = s * 0.32;
    return q;
  });
  const bd = grp(mesh(m), mesh(ey, MAT.glow, false), ...wg);
  g.add(bd);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y + e.h / 2, 0);
    wg.forEach((w, i) => {
      const a = e.st === 3 ? -0.9 + Math.sin(t * 30) * 0.12 : Math.sin(t * (e.st === 2 ? 40 : 24)) * 0.8;
      w.rotation.z = (i ? 1 : -1) * a;
    });
    bd.rotation.y = e.dir * 0.4;
    bd.rotation.z = e.st === 1 ? Math.sin(t * 50) * 0.12 : e.st === 2 ? -e.vx * 0.04 : e.st === 3 ? 0.5 + Math.sin(t * 22) * 0.1 : 0;
  };
};
