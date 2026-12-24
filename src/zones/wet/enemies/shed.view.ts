import * as THREE from 'three';
import type { View } from '../../../view/entity.ts';
import { MAT, mesh } from '../../../view/kit.ts';
import { B, grp } from '../../../view/parts.ts';

/** 녹아내린 갈색 덩어리. 등에 카세트 껍데기 조각이 박혀 있다 */
export const shedView: View = ({ e, g }) => {
  const goo = new THREE.MeshStandardMaterial({
      color: '#6b3414',
      roughness: 0.12,
      metalness: 0.25,
      emissive: '#3a1606',
      emissiveIntensity: 0.7,
    }),
    ball = new THREE.SphereGeometry(1, 18, 14);
  const lump = [
    [0, 0.42, 0, 0.56, 0.46, 0.5],
    [-0.34, 0.3, 0.12, 0.3, 0.3, 0.32],
    [0.36, 0.28, 0.1, 0.28, 0.27, 0.3],
    [0.1, 0.72, 0, 0.26, 0.3, 0.26],
  ].map(([x, y, z, a, b, c]) => {
    const m = new THREE.Mesh(ball, goo);
    m.position.set(x, y, z);
    m.scale.set(a, b, c);
    return m;
  });
  const shell = B();
  shell.box(-0.12, 0.66, 0.26, 0.46, 0.3, 0.1, '#e8dcc0', 0.03).box(-0.12, 0.64, 0.32, 0.3, 0.12, 0.03, '#a8e05a', 0.01);
  const eye = B();
  for (const x of [-0.17, 0.19]) eye.cyl(x, 0.38, 0.47, 0.085, 0.05, 'z', '#d8ff7a', 12);
  const bd = grp(...lump, mesh(shell), mesh(eye, MAT.glow, false));
  const str = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 1),
    new THREE.MeshStandardMaterial({ color: '#7a3c18', roughness: 0.2, metalness: 0.4, side: THREE.DoubleSide, emissive: '#3a1606' }),
  );
  g.add(bd, str);
  // 매달린 실은 위쪽의 첫 단단한 바닥까지 이어진다
  let top = -1;
  return (t, dt) => {
    g.visible = !e.dead;
    if (top < 0) top = e.y0 + 1;
    g.position.set(e.x + e.w / 2, e.y, 0);
    const flat = e.st === 3 ? Math.min(1, e.t * 9) : 0,
      tr = e.st === 1 ? Math.sin(t * 60) * 0.05 : 0,
      hang = e.st === 0 ? Math.sin(t * 2 + e.x) * 0.06 : 0,
      sy = e.st === 2 ? 1.35 : 1 - flat * 0.45 + hang;
    bd.scale.set(e.st === 2 ? 0.8 : 1 + flat * 0.55 - hang, sy, 1 + flat * 0.3);
    bd.position.x = tr;
    str.visible = e.st !== 3 || e.t > 1.3;
    const h = Math.max(0.1, top - e.y - 0.7);
    str.scale.set(1 - Math.min(0.6, h * 0.05), h, 1);
    str.position.set(tr, 0.7 + h / 2, -0.05);
  };
};
