import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const hissView: View = ({ e, g, sim }) => {
  const b = B();
  b.box(0, 0.1, 0, 0.9, 0.2, 0.8, '#2a1a17', 0.05).cyl(0, 0.3, 0, 0.1, 0.3, 'y', '#8d8073', 10);
  g.add(mesh(b));
  const h = B();
  h.cyl(0.05, 0, 0, 0.16, 0.5, 'x', '#7a4a86', 16, 0.42)
    .cyl(-0.3, 0, 0, 0.18, 0.3, 'x', '#2a1a17', 14)
    .ring(0.31, 0, 0, 0.42, 0.05, 'x', '#e7ab3c', 20, 6);
  const c = B();
  c.ball(0.2, 0, 0, 0.12, 0.16, 0.16, '#ff8adf', 10);
  const cz = mesh(c, MAT.glow, false),
    H = grp(mesh(h), cz);
  H.position.y = 0.62;
  g.add(H);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + 0.45, e.y, 0);
    const p = sim.p,
      a = Math.atan2(p.y - e.y, p.x - e.x - 0.45);
    H.rotation.set(0, 0, 0);
    H.rotation.z = a;
    const k = e.t > 1.4 ? 1 + (e.t - 1.4) * 0.5 : 1;
    H.scale.setScalar(k);
    cz.scale.setScalar(e.t > 1.4 ? 1.6 : 1);
  };
};
