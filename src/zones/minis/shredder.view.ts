import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt, pool, column } from '../../view/miniparts.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.box(0, 1.35, 0, 2.6, 1.5, 1.6, '#5a6a72', 0.14)
    .box(0, 0.5, 0, 2.8, 0.3, 1.7, '#26363a', 0.05)
    .box(0, 1.4, 0.8, 1.5, 0.7, 0.08, '#eafcff', 0.05);
  for (const s of [-1, 1]) b.box(s * 1.42, 1.3, 0, 0.2, 1, 1, '#ff5a3c', 0.05);
  const body = grp(mesh(b)),
    rolls = [-0.55, 0.55].map(x => {
      const q = B();
      q.cyl(0, 0, 0, 0.42, 1.5, 'z', '#c4d3d6', 14);
      for (let i = 0; i < 9; i++)
        q.box(Math.cos(i * 0.698) * 0.45, Math.sin(i * 0.698) * 0.45, ((i % 3) - 1) * 0.45, 0.2, 0.2, 0.3, '#f4fbff', 0.02);
      const m = grp(mesh(q));
      m.position.set(x, 0.3, 0);
      body.add(m);
      return m;
    }),
    top = B();
  top.box(0.65, 0, 0, 1.3, 0.16, 1.4, '#26363a', 0.04).box(0.65, 0.1, 0, 0.9, 0.06, 0.9, '#ffcf5a', 0.02);
  const lids = [-1, 1].map(s => {
      const m = grp(mesh(top));
      m.scale.x = -s;
      m.position.set(s * 1.3, 2.15, 0);
      body.add(m);
      return m;
    }),
    lm = lampMat(),
    core = glowSprite('#6dffb0', 3.6, 0);
  for (const s of [-1, 1]) {
    const q = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), lm);
    q.position.set(s * 0.36, 1.45, 0.88);
    body.add(q);
  }
  core.position.set(0, 2.35, 0.4);
  body.add(core);
  g.add(body);
  const paper = new THREE.MeshStandardMaterial({
      color: '#fff8e6',
      side: THREE.DoubleSide,
      roughness: 0.8,
      emissive: '#fff1c8',
      emissiveIntensity: 0.25,
    }),
    mail = pool(g, 8, () => {
      const q = new THREE.BufferGeometry();
      q.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [0.8, 0, 0, -0.7, 0.12, 0.6, -0.5, 0, 0, 0.8, 0, 0, -0.5, 0, 0, -0.7, 0.12, -0.6, 0.8, 0, 0, -0.5, 0, 0, -0.6, -0.34, 0],
          3,
        ),
      );
      q.computeVertexNormals();
      return new THREE.Mesh(q, paper);
    }),
    strips = pool(g, 24, () => {
      const r = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 9), paper);
        m.position.x = (i - 2) * 0.46;
        r.add(m);
      }
      return r;
    }),
    shade = pool(g, 24, () => column('#ff5a3c', 0.16, 1, 9));
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3);
    body.position.set(e.x + jolt(e) + (e.chew ? Math.sin(t * 60) * 0.05 : 0), e.y, 0);
    rolls.forEach((r, i) => (r.rotation.z = (i ? 1 : -1) * t * (e.chew ? 26 : 5)));
    const k = e.open ?? 0;
    lids.forEach((l, i) => (l.rotation.z = (i ? -1 : 1) * k * 1.9));
    core.material.opacity = k * 0.9;
    lm.color.set(e.flash > 0 ? '#fff' : e.chew ? '#ff2f1f' : k > 0.5 ? '#6dffb0' : '#ffd04a');
    mail.forEach((m, i) => {
      const q = e.mail?.[i];
      m.visible = !!q;
      if (!q) return;
      m.position.set(q.x, q.y, 0.1);
      m.scale.set(q.v > 0 ? 1.15 : -1.15, 1.15, 1.15);
      m.rotation.x = Math.sin(t * 6 + i) * 0.25;
    });
    strips.forEach((m, i) => {
      const s = e.strips?.[i];
      m.visible = shade[i].visible = !!s;
      if (!s) return;
      const y = s.t < 0.8 ? 9 : s.t < 0.95 ? (0.95 - s.t) * 60 : 0;
      m.visible = s.t > 0.78;
      m.position.set(s.x + s.w / 2, F + 4.5 + y, 0.1);
      m.scale.x = s.w / 2.5;
      shade[i].visible = s.t < 0.95;
      shade[i].position.set(s.x + s.w / 2, F + 4.5, 0.2);
      shade[i].scale.x = s.w - 0.25;
    });
  };
};
