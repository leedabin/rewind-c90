import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt, pool, column } from '../../view/miniparts.ts';
import { HALF } from './projector.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.box(0, 1, 0, 2.2, 1.5, 1.4, '#6a5fa8', 0.16)
    .box(0, 0.98, 0.72, 1.7, 1, 0.06, '#1c1730', 0.06)
    .cyl(0, 0.08, 0, 0.62, 0.5, 'y', '#cfccc6', 26)
    .cyl(0, -0.16, 0, 0.74, 0.14, 'y', '#e7ab3c', 26);
  for (let i = 0; i < 7; i++) b.box(-0.75 + i * 0.25, 1.92, 0, 0.14, 0.42, 1, i % 2 ? '#fff4da' : '#8f7bff', 0.02);
  const body = grp(mesh(b)),
    lens = new THREE.Mesh(new THREE.SphereGeometry(0.5, 22, 16), new THREE.MeshBasicMaterial({ color: '#fff' })),
    glow = glowSprite('#fff6d8', 5, 0.6),
    lm = lampMat(),
    arm = new THREE.Group();
  for (const s of [-1, 1]) {
    const q = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), lm);
    q.position.set(s * 0.35, 1.1, 0.8);
    body.add(q);
  }
  lens.position.set(0, -0.1, 0);
  arm.add(lens, glow);
  body.add(arm);
  g.add(body);
  const beam = () => {
      const s = new THREE.Shape(),
        w = Math.tan(HALF) * 26;
      s.moveTo(0, 0);
      s.lineTo(-w, -26);
      s.lineTo(w, -26);
      return new THREE.Mesh(new THREE.ShapeGeometry(s), addMat('#fff3c8', 0.32));
    },
    beams = pool(g, 2, beam),
    cans = [0, 1].map(() => {
      const q = B();
      q.cyl(0, 0, 0, 1.5, 0.34, 'y', '#cfccc6', 34).cyl(0, 0.2, 0, 1.2, 0.1, 'y', '#8a86a0', 30).cyl(0, 0, 0, 0.3, 0.6, 'y', '#e7ab3c', 16);
      const m = grp(mesh(q));
      g.add(m);
      return m;
    }),
    shade = [0, 1].map(() => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 0.2),
        new THREE.MeshBasicMaterial({ color: '#0a0716', transparent: true, opacity: 0.6, depthWrite: false }),
      );
      g.add(m);
      return m;
    }),
    W = (e.x2 - e.x1) / 5,
    panes = [...Array(5)].map((_, i) => {
      const m = column('#fff3c8', 0.3, W, 12);
      m.position.set(e.room.x + e.x1 + (i + 0.5) * W, e.room.y + 9, 0.3);
      g.add(m);
      return m;
    });
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + 3,
      cool = e.mode === 'cool' || e.stun > 0;
    body.position.set(e.x + jolt(e), e.y + 0.4, 0);
    body.rotation.z = cool ? 0 : (e.a ?? 0) * 0.35 * (e.lit ? 1 : 0);
    (lens.material as THREE.MeshBasicMaterial).color.set(cool ? '#ff6a3c' : e.lit || e.flashOn ? '#fff' : '#8a7fc0');
    glow.material.color.set(cool ? '#ff8a4a' : '#fff6d8');
    glow.material.opacity = cool ? 0.6 : e.lit === 1 || e.flashOn ? 0.8 : 0.2;
    lm.color.set(e.flash > 0 ? '#fff' : (e.open ?? 0) > 0.5 ? '#6dffb0' : '#ffd04a');
    beams.forEach((m, i) => {
      const a = e.beams?.[i];
      m.visible = a !== undefined && !!e.lit;
      if (a === undefined) return;
      m.position.set(e.x, e.y, 0.35);
      m.rotation.z = a;
      (m.material as THREE.MeshBasicMaterial).opacity = e.lit === 1 ? 0.3 + Math.sin(t * 50) * 0.03 : 0.08;
    });
    cans.forEach((m, i) => {
      const c = e.cans?.[i];
      m.visible = shade[i].visible = !!e.on && !!c;
      if (!c) return;
      m.position.set(c.x, c.y, 0);
      m.rotation.y = t * 0.6;
      const k = (e.y - F) / Math.max(1, e.y - c.y);
      shade[i].visible = !!e.on && e.y > c.y + 1;
      shade[i].position.set(e.x + (c.x - e.x) * k, F + 0.08, 1.2);
      shade[i].scale.x = k * 0.6;
    });
    panes.forEach((m, i) => {
      const show = !!e.on && e.mode === 'slides';
      m.visible = show && i !== e.slot;
      (m.material as THREE.MeshBasicMaterial).opacity = e.flashOn ? 0.75 : 0.09 + (Math.sin(t * 20) > 0 ? 0.03 : 0);
    });
  };
};
