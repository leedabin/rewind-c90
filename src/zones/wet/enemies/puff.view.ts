import * as THREE from 'three';
import type { View } from '../../../view/entity.ts';
import { MAT, mesh } from '../../../view/kit.ts';
import { B, glowSprite, grp } from '../../../view/parts.ts';

/** 스피커 상자 위로 핀 버섯 갓. 부풀면 무늬가 밝아진다 */
export const puffView: View = ({ e, g }) => {
  const b = B();
  b.box(0, 0.26, 0, 1.24, 0.52, 1, '#4b5a49', 0.08)
    .cyl(0, 0.26, 0.5, 0.2, 0.06, 'z', '#1b241a', 18)
    .cyl(0, 0.26, 0.54, 0.09, 0.05, 'z', '#a8e05a', 12);
  for (const [x, y] of [
    [-0.45, 0.5],
    [0.42, 0.46],
    [-0.5, 0.18],
  ] as const)
    b.ball(x, y, 0.42, 0.12, 0.08, 0.1, '#cfe39a', 8);
  const cap = B();
  cap.cyl(0, 0.12, 0, 0.17, 0.3, 'y', '#e9efd0', 12).ball(0, 0.36, 0, 0.62, 0.34, 0.58, '#d8713c', 20);
  const dots = B();
  for (const [x, y, r] of [
    [-0.3, 0.52, 0.11],
    [0.1, 0.6, 0.13],
    [0.38, 0.44, 0.09],
    [-0.05, 0.38, 0.08],
  ] as const)
    dots.ball(x, y, 0.42, r, r * 0.8, 0.09, '#fff3c0', 10);
  const top = grp(mesh(cap), mesh(dots, MAT.glow, false));
  top.position.y = 0.48;
  g.add(mesh(b), top);
  const cloud = new THREE.Group();
  const bits = Array.from({ length: 9 }, (_, i) => {
    const s = glowSprite(i % 3 ? '#b6e06a' : '#f2f7b8', 1, 0.5);
    s.userData.a = (i / 9) * 6.283;
    cloud.add(s);
    return s;
  });
  g.add(cloud);
  return t => {
    const c = e.cl;
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y, 0);
    const k = e.st === 1 ? Math.min(1, e.t / 0.6) : Math.max(0, 1 - e.t * 5) * (e.t < 0.2 && c ? 1 : 0);
    top.scale.set(1 + k * 0.4, 1 + k * 0.5 + Math.sin(t * 2.2 + e.x) * 0.03, 1 + k * 0.4);
    top.rotation.z = e.st === 1 ? Math.sin(t * 45) * 0.06 : 0;
    cloud.visible = !!c;
    if (!c) return;
    cloud.position.set(c.x - g.position.x, c.y - e.y, 0.3);
    const fade = Math.min(1, (3 - c.t) * 1.6);
    bits.forEach((s, i) => {
      const a = s.userData.a + t * (i % 2 ? 0.7 : -0.5),
        r = (c.r ?? 0.5) * (0.35 + (i % 3) * 0.27);
      s.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.85, (i % 3) * 0.1);
      s.scale.setScalar((c.r ?? 0.5) * 1.5);
      s.material.opacity = 0.42 * fade;
    });
  };
};
