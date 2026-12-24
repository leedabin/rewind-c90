import * as THREE from 'three';
import type { View } from '../../../view/entity.ts';
import { MAT, mesh } from '../../../view/kit.ts';
import { B, deckReel, grp } from '../../../view/parts.ts';

/** 엉킨 테이프에 매달린 큰 릴. 가장자리의 이 빠진 톱니가 눈에 띈다 */
export const chewedView: View = ({ e, g }) => {
  const reel = deckReel(0.62, '#d9e6c4', '#5a3a1c'),
    t1 = B();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 6.283;
    t1.box(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0, 0.16, 0.16, 0.16, '#c9502a', 0.03);
  }
  const eye = B();
  eye.cyl(0, 0, 0.13, 0.17, 0.05, 'z', '#ff5a3c', 14);
  const bd = grp(reel, mesh(t1)),
    ey = mesh(eye, MAT.glow, false);
  const strips = [-0.13, 0, 0.13].map((x, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.11, 1, 1, 8),
      new THREE.MeshStandardMaterial({
        color: ['#6b3018', '#8c4522', '#5b2511'][i],
        roughness: 0.25,
        metalness: 0.4,
        side: THREE.DoubleSide,
        emissive: '#2a0d04',
      }),
    );
    m.userData.x = x;
    return m;
  });
  const rope = grp(...strips);
  g.add(bd, ey, rope);
  return t => {
    g.visible = !e.dead;
    const len = e.len ?? 4.2,
      a = e.a ?? 0;
    g.position.set(e.x + e.w / 2, e.y + e.h / 2, 0);
    bd.rotation.z = t * 3;
    rope.rotation.z = a;
    strips.forEach((m, i) => {
      m.position.set(m.userData.x + Math.sin(t * 6 + i * 2) * 0.03, len / 2, -0.05 + i * 0.03);
      m.scale.y = len;
      m.rotation.y = Math.sin(t * 2 + i) * 0.5;
    });
  };
};
