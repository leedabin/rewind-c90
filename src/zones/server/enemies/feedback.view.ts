import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const feedbackView: View = ({ e, g, sim }) => {
  const m = B(),
    s = B();
  m.box(0, 0.32, 0, 0.94, 0.46, 0.66, '#b8322a', 0.09).box(0, 0.3, 0.33, 0.7, 0.22, 0.04, '#1c1210', 0.03);
  for (let i = 0; i < 4; i++) for (const z of [-0.18, 0.18]) s.cyl(-0.33 + i * 0.22, 0.74, z, 0.09, 0.42, 'y', '#e6ded0', 7, 0);
  const ey = B();
  ey.box(-0.16, 0.31, 0.36, 0.16, 0.08, 0.02, '#ffd24a', 0).box(0.16, 0.31, 0.36, 0.16, 0.08, 0.02, '#ffd24a', 0);
  const w = [-0.3, 0.3].map(x => {
    const q = deckReel(0.16, '#cbb68f', '#2a1a17');
    q.position.set(x, 0.15, 0.36);
    return q;
  });
  const bd = grp(mesh(m), mesh(s, MAT.metal), mesh(ey, MAT.glow, false));
  g.add(bd, ...w);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y, 0);
    bd.position.x = Math.sin(t * 60) * 0.012;
    w.forEach(q => (q.rotation.z = -e.x * 5));
  };
};
