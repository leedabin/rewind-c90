import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const clickView: View = ({ e, g, sim }) => {
  // 편집용 자르는 틀. 다음에 나타날 자리에 점선 윤곽이 먼저 뜬다
  const m = B();
  m.box(0, 0.1, 0, 1, 0.22, 0.8, '#8b8f94', 0.05)
    .box(0, 0.56, 0, 0.9, 0.62, 0.5, '#e9e2d4', 0.1)
    .box(0, 0.56, 0.26, 0.72, 0.4, 0.03, '#1c1012', 0.03)
    .box(0, 0.93, 0, 0.5, 0.14, 0.3, '#ff7a1c', 0.04);
  const ey = B();
  ey.box(-0.17, 0.58, 0.29, 0.18, 0.05, 0.02, '#ffc04a', 0)
    .box(0.17, 0.58, 0.29, 0.18, 0.05, 0.02, '#ffc04a', 0)
    .box(0, 0.45, 0.29, 0.3, 0.04, 0.02, '#ffc04a', 0);
  const bd = grp(mesh(m, MAT.metal), mesh(ey, MAT.glow, false)),
    gh = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 0.7)),
      new THREE.LineBasicMaterial({ color: '#ffc04a', transparent: true }),
    );
  g.add(bd, gh);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + 0.5, e.y, 0);
    const u = e.ph ?? 1;
    bd.scale.set(u < 0.12 ? 0.2 + u * 6.6 : 1, u < 0.12 ? 1.5 - u * 4 : u > 0.88 ? 1 - (u - 0.88) * 5 : 1, 1);
    bd.position.x = u > 0.7 ? Math.sin(t * 70) * 0.04 : 0;
    const nx = e.k ? e.x0 : e.room.x + (e.x2 ?? 0),
      ny = e.k ? e.y0 : e.room.y + (e.y2 ?? 0);
    gh.visible = e.x2 !== undefined;
    gh.position.set(nx - e.x, ny - e.y + 0.5, 0);
    gh.material.opacity = 0.15 + u * 0.85;
    gh.scale.setScalar(1.35 - u * 0.35);
  };
};
