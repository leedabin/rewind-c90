import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const dropoutView: View = ({ e, g, sim }) => {
  const m = B(),
    pl = B();
  m.box(-0.05, 0.68, 0, 1.0, 0.8, 0.7, '#5d6d70', 0.1)
    .box(-0.05, 1.16, 0, 0.7, 0.12, 0.14, '#8d8073', 0.04)
    .box(-0.05, 0.2, 0, 0.9, 0.2, 0.6, '#241816', 0.05);
  pl.box(0.56, 0.62, 0, 0.2, 1.1, 0.95, '#c9c2b8', 0.06);
  for (let i = 0; i < 3; i++) pl.box(0.67, 0.3 + i * 0.32, 0, 0.04, 0.12, 0.8, i === 1 ? '#e2622b' : '#5d6d70', 0.01);
  const ey = B();
  ey.cyl(-0.25, 0.72, 0.36, 0.17, 0.04, 'z', '#ff5a3c', 14).cyl(0.18, 0.72, 0.36, 0.17, 0.04, 'z', '#ff5a3c', 14);
  const E = mesh(ey, MAT.glow, false),
    rg = B();
  rg.ring(-0.25, 0.72, 0.36, 0.21, 0.04, 'z', '#1c1210').ring(0.18, 0.72, 0.36, 0.21, 0.04, 'z', '#1c1210');
  const bd = grp(mesh(m), mesh(pl, MAT.metal), E, mesh(rg));
  g.add(bd);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y, 0);
    bd.scale.x = e.dir > 0 ? 1 : -1;
    bd.rotation.z = e.rush === 1 ? Math.sin(t * 60) * 0.05 + e.dir * 0.12 : e.rush === 2 ? -e.dir * 0.14 : 0;
    bd.position.y = e.rush === 2 ? Math.abs(Math.sin(t * 22)) * 0.07 : Math.abs(Math.sin(t * 5)) * 0.03;
    E.visible = e.rush !== 1 || Math.sin(t * 40) > 0;
  };
};
