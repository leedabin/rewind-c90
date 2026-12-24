import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, glowSprite, grp } from '../../view/parts.ts';
import { jolt, pool, column } from '../../view/miniparts.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.box(0, 1.4, 0, 2.2, 2.6, 1.2, '#d8d6d2', 0.18)
    .box(0, 1.9, 0.6, 1.8, 1.05, 0.06, '#f7f4ea', 0.05)
    .box(0, 0.12, 0, 2.5, 0.24, 1.4, '#3a3a40', 0.05)
    .cyl(0, 0.85, 0.6, 0.3, 0.12, 'z', '#55555c', 22);
  for (let i = 0; i < 9; i++) {
    const a = 2.5 - i * 0.235;
    b.box(Math.cos(a) * 0.8, 1.5 + Math.sin(a) * 0.72, 0.65, 0.05, 0.14, 0.02, i > 6 ? '#e2352a' : '#3a3a40', 0.01);
  }
  const body = grp(mesh(b)),
    nb = B();
  nb.box(0, 0.36, 0, 0.05, 0.72, 0.03, '#e2352a', 0.01).cyl(0, 0, 0, 0.09, 0.06, 'z', '#3a3a40', 14);
  const needle = grp(mesh(nb)),
    pb = B();
  pb.box(0, 0.75, 0, 0.09, 1.5, 0.08, '#8d8073', 0.02).box(0, 1.05, 0, 0.4, 0.3, 0.2, '#e7ab3c', 0.05);
  const pend = grp(mesh(pb)),
    ears = [-1, 1].map(s => {
      const q = B();
      q.cyl(0, 0, 0, 0.55, 0.22, 'x', '#b9b6b0', 26, 0.2).cyl(s * 0.1, 0, 0, 0.32, 0.12, 'x', '#55555c', 22);
      const m = grp(mesh(q));
      m.position.set(s * 1.25, 1.5, 0);
      body.add(m);
      return m;
    }),
    glow = glowSprite('#6dffb0', 3.6, 0);
  needle.position.set(0, 1.45, 0.68);
  pend.position.set(0, 2.7, 0);
  glow.position.set(0, 1.7, 1.2);
  body.add(needle, pend, glow);
  g.add(body);
  const hits = pool(g, 9, () => column('#ff5a4a', 0.4, 3, 9)),
    waves = pool(g, 6, () => new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 2), addMat('#fff', 0.55))),
    rings = pool(g, 3, () => new THREE.Mesh(new THREE.TorusGeometry(1, 0.008, 5, 72), addMat('#fff', 0.4)));
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3),
      L = e.loud ?? 0;
    body.position.set(e.x + jolt(e) + (e.mode === 'shout' ? Math.sin(t * 70) * 0.08 : 0), F, 0);
    body.rotation.y = -e.side * 0.4;
    needle.rotation.z = 1.05 - L * 2.1 + Math.sin(t * 30) * 0.02;
    pend.rotation.z = e.mode === 'hear' ? Math.cos((e.beat ?? 0) * 6.283) * 0.6 : 0;
    ears.forEach((m, i) => m.scale.setScalar(1 + (e.ear ?? 0) * 0.45 + (i ? 1 : 1) * (e.mask && e.mode === 'hear' ? 0.12 : 0)));
    glow.material.opacity = e.mode === 'hear' ? (e.mask ? 0.75 : 0.15) : e.mode === 'shout' ? 0.6 : 0;
    glow.material.color.set(e.mode === 'shout' ? '#ff4a36' : L > 0.6 ? '#ffb23c' : '#6dffb0');
    // 똑 소리가 퍼지는 동안만 움직여도 된다. 고리가 살아 있는 시간이 곧 여유다
    rings.forEach((m, i) => {
      const u = (e.beat ?? 1) * 2.2 - i * 0.12;
      m.visible = e.mode === 'hear' && u > 0 && u < 1;
      m.position.set(e.x, F + 1.8, 0.6);
      m.scale.setScalar(0.5 + u * 26);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - u) * 0.35;
    });
    hits.forEach((m, i) => {
      const h = e.hits?.[i];
      m.visible = !!h;
      if (!h) return;
      const on = h.t > 0.5;
      m.position.set(h.x, F + 4.5, 0.3);
      m.scale.x = on ? 1 : 0.15 + h.t * 1.5;
      (m.material as THREE.MeshBasicMaterial).opacity = on ? 0.6 : 0.18;
    });
    waves.forEach((m, i) => {
      const w = e.wave?.[i];
      m.visible = !!w;
      if (w) m.position.set(w.x, F + 0.45, 0);
    });
  };
};
