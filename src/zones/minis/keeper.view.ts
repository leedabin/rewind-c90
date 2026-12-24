import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, dcl, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt } from '../../view/miniparts.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const goo = new THREE.MeshStandardMaterial({
      color: '#5b2c14',
      roughness: 0.14,
      metalness: 0.3,
      emissive: '#2a1005',
      emissiveIntensity: 0.8,
    }),
    ball = new THREE.SphereGeometry(1, 22, 16),
    body = new THREE.Group();
  for (const [x, y, z, a, b, c] of [
    [0, 0.85, 0, 1.25, 0.95, 0.95],
    [-0.75, 0.45, 0.2, 0.62, 0.5, 0.6],
    [0.8, 0.42, 0.15, 0.6, 0.48, 0.6],
    [0.05, 1.62, 0, 0.72, 0.62, 0.62],
  ]) {
    const m = new THREE.Mesh(ball, goo);
    m.position.set(x, y, z);
    m.scale.set(a, b, c);
    m.castShadow = true;
    body.add(m);
  }
  const p = B();
  // 등에 꽂힌 카세트들과 사서의 안경
  for (const [x, y, r, c] of [
    [-1, 1.2, 0.5, '#d3c79d'],
    [-0.6, 1.75, 0.8, '#7d9a80'],
    [1, 1.15, -0.5, '#a8603c'],
    [0.62, 1.85, -0.7, '#cfc49c'],
  ] as const)
    p.box(x, y, -0.25 + r * 0.1, 0.72, 0.46, 0.14, c, 0.03);
  for (const s of [-1, 1]) p.ring(s * 0.27, 1.7, 0.6, 0.2, 0.045, 'z', '#e7ab3c', 20, 6);
  p.box(0, 1.7, 0.62, 0.16, 0.05, 0.05, '#e7ab3c', 0.01)
    .box(0, 2.2, 0, 0.7, 0.12, 0.5, '#36452f', 0.04)
    .box(0, 2.34, 0, 0.42, 0.24, 0.32, '#36452f', 0.04);
  body.add(mesh(p));
  const lm = lampMat();
  for (const s of [-1, 1]) {
    const q = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), lm);
    q.position.set(s * 0.27, 1.7, 0.62);
    body.add(q);
  }
  const heart = grp(dcl('cassette', 0.95, 0.62, 0, 0, 0.09)),
    hb = B();
  hb.box(0, 0, 0, 1, 0.66, 0.16, '#efe3c6', 0.04);
  heart.add(mesh(hb));
  heart.position.set(0, 0.9, 1.02);
  const hg = glowSprite('#6dffb0', 3, 0);
  hg.position.set(0, 0.9, 1.3);
  body.add(heart, hg);
  g.add(body);
  const bubs = [...Array(12)].map((_, i) => {
      const m = new THREE.Mesh(ball, goo);
      m.scale.setScalar(0.12 + (i % 4) * 0.05);
      g.add(m);
      return m;
    }),
    mark = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5), addMat('#a8e05a', 0.16)),
    globs = [...Array(9)].map(() => {
      const m = new THREE.Mesh(ball, goo);
      m.scale.setScalar(0.36);
      g.add(m);
      return m;
    });
  g.add(mark);
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3),
      h = e.h2 ?? 1;
    body.visible = h > 0.05;
    const w = 1 + (1 - Math.min(1.9, h)) * 0.35;
    body.position.set(e.x + jolt(e), e.y, 0);
    body.scale.set(Math.max(0.5, w) * (1 + Math.sin(t * 3) * 0.02), Math.max(0.01, h) * (1 + Math.sin(t * 3 + 1) * 0.03), 1);
    lm.color.set(e.flash > 0 ? '#fff' : e.heart ? '#6dffb0' : '#d8ff7a');
    const on = e.heart || e.stun > 0;
    heart.visible = !!on;
    hg.material.opacity = on ? 0.7 + Math.sin(t * 12) * 0.2 : 0;
    bubs.forEach((m, i) => {
      m.visible = !!e.bub;
      const u = (t * (1.6 + (i % 3) * 0.5) + i * 0.37) % 1;
      m.position.set(e.x + Math.sin(i * 2.4) * 1.1, F + u * (e.bub === 2 ? 1.6 : 0.7), 0.3 + (i % 3) * 0.2);
    });
    mark.visible = e.bub === 2;
    mark.position.set(e.x, F + 2.5, 0.2);
    globs.forEach((m, i) => {
      const q = e.globs?.[i];
      m.visible = !!q;
      if (q) m.position.set(q.x, q.y, 0.1);
    });
  };
};
