import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const walkerView: View = ({ e, g, sim }) => {
  const m = B();
  m.box(0, 0.47, 0, 0.82, 0.56, 0.5, '#e9ac38', 0.08)
    .box(0, 0.47, 0.25, 0.6, 0.36, 0.04, '#2a1a17', 0.03)
    .box(0.3, 0.82, 0, 0.06, 0.2, 0.06, '#8d8073', 0.01)
    .ball(0.3, 0.95, 0, 0.08, 0.08, 0.08, '#ff5a3c', 8)
    .box(0, 0.7, 0.27, 0.66, 0.06, 0.03, '#e2622b', 0.01);
  const eye = B();
  eye.ball(0.12, 0.48, 0.27, 0.13, 0.13, 0.08, '#ff5a3c', 10);
  const w = [-0.27, 0.27].map(x => {
    const q = deckReel(0.21, '#efe0c0', '#3a2620');
    q.position.set(x, 0.2, 0.24);
    return q;
  });
  const bd = grp(mesh(m), mesh(eye, MAT.glow, false));
  g.add(bd, ...w);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y, 0);
    bd.position.y = Math.abs(Math.sin(t * 9)) * 0.04;
    bd.rotation.y = e.dir > 0 ? 0.5 : -0.5 + Math.PI * 0;
    bd.scale.x = e.dir > 0 ? 1 : -1;
    w.forEach(q => (q.rotation.z = -e.x * 4));
  };
};
