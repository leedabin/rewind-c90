import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const humView: View = ({ e, g, sim }) => {
  // 말굽 전자석. 고리가 안으로 빨려 든다
  const m = B(),
    c = B();
  m.box(0, 0.34, 0, 1.05, 0.34, 0.5, '#3c3538', 0.1)
    .box(-0.4, -0.08, 0, 0.28, 0.72, 0.5, '#b32c22', 0.06)
    .box(0.4, -0.08, 0, 0.28, 0.72, 0.5, '#b32c22', 0.06)
    .box(-0.4, -0.46, 0, 0.3, 0.16, 0.52, '#d8cdb8', 0.03)
    .box(0.4, -0.46, 0, 0.3, 0.16, 0.52, '#d8cdb8', 0.03);
  for (let i = 0; i < 4; i++)
    c.ring(-0.4 + 0, 0.12 - i * 0.11, 0, 0.22, 0.045, 'y', '#e08a3c', 12, 5).ring(
      0.4,
      0.12 - i * 0.11,
      0,
      0.22,
      0.045,
      'y',
      '#e08a3c',
      12,
      5,
    );
  const ey = B();
  ey.box(-0.15, 0.36, 0.26, 0.16, 0.1, 0.03, '#ffb23c', 0.01).box(0.15, 0.36, 0.26, 0.16, 0.1, 0.03, '#ffb23c', 0.01);
  const bd = grp(mesh(m), mesh(c, MAT.metal), mesh(ey, MAT.glow, false)),
    rs = [0, 1, 2].map(() => new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 56), addMat('#ff7a2c', 0.3)));
  g.add(bd, ...rs);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y + e.h / 2, 0);
    const p = sim.p;
    bd.rotation.z = Math.atan2(p.y + 0.6 - e.y - 0.6, p.x - e.x - 0.6) + Math.PI / 2;
    const k = e.pull || 0;
    bd.scale.setScalar(1 + Math.sin(t * 30) * 0.03 * (k > 0 ? 1 : 0));
    rs.forEach((q, i) => {
      const u = 1 - ((t * 0.8 + i / 3) % 1);
      q.scale.setScalar(0.6 + u * 5.9);
      q.material.opacity = (1 - u) * (0.16 + k * 0.7);
    });
  };
};
