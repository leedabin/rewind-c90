import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt, pool, column } from '../../view/miniparts.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.ring(0, 1.75, 0, 1.68, 0.2, 'z', '#c4d3d6', 40, 10)
    .box(0, 0.1, 0, 2.6, 0.24, 1.3, '#35c9dd', 0.05)
    .cyl(0, 1.75, -0.5, 1.5, 0.2, 'z', '#12262c', 36);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571 + 0.785;
    b.box(Math.cos(a) * 1.72, 1.75 + Math.sin(a) * 1.72, 0, 0.34, 0.34, 0.7, '#8aa2a8', 0.05);
  }
  const body = grp(mesh(b)),
    w = B();
  w.cyl(0, 0, 0.1, 0.42, 0.5, 'z', '#2a4048', 24);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.283,
      c = Math.cos(a),
      s = Math.sin(a);
    w.quad(
      [c * 0.35 - s * 0.2, s * 0.35 + c * 0.2, 0.16],
      [c * 1.5 - s * 0.62, s * 1.5 + c * 0.62, 0.02],
      [c * 1.5 + s * 0.3, s * 1.5 - c * 0.3, 0.3],
      [c * 0.35 + s * 0.2, s * 0.35 - c * 0.2, 0.2],
      '#dcebee',
    );
  }
  const blades = grp(
      new THREE.Mesh(
        w.geo(),
        new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.3, metalness: 0.6 }),
      ),
    ),
    lm = lampMat(),
    eye = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), lm),
    glow = glowSprite('#6dffb0', 3.4, 0);
  blades.position.set(0, 1.75, 0);
  eye.position.set(0, 1.75, 0.42);
  glow.position.set(0, 1.75, 0.8);
  body.add(blades, eye, glow);
  g.add(body);
  const ICE = new THREE.MeshStandardMaterial({
      color: '#c8f4ff',
      roughness: 0.1,
      metalness: 0.1,
      emissive: '#2f9ab8',
      emissiveIntensity: 0.6,
    }),
    shards = pool(g, 10, () => {
      const m = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.05, 5), ICE);
      return m;
    }),
    drops = pool(g, 10, () => {
      const m = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.4, 5), ICE);
      m.rotation.x = Math.PI;
      return m;
    }),
    marks = pool(g, 10, () => column('#9fefff', 0.16, 0.7, 9)),
    streaks = pool(g, 26, () => column('#cdf6ff', 0.3, 2.6, 0.05)),
    frost = column('#bff4ff', 0.3, 2.2, 10);
  g.add(frost);
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3),
      L = e.room.x + e.x1,
      R = e.room.x + e.x2;
    body.position.set(e.x + jolt(e), F, 0);
    body.rotation.y = -e.side * 0.5;
    blades.rotation.z = -(e.rot ?? 0);
    const st = e.mode === 'stall' || e.stun > 0;
    lm.color.set(e.flash > 0 ? '#fff' : st ? '#6dffb0' : e.mode === 'pull' ? '#ff5a3c' : e.mode === 'blow' ? '#3fd6ff' : '#ffd04a');
    glow.material.color.copy(lm.color);
    glow.material.opacity = st ? 0.85 : 0.35;
    shards.forEach((m, i) => {
      const s = e.shards?.[i];
      m.visible = !!s;
      if (!s) return;
      m.position.set(s.x, s.y, 0.1);
      m.rotation.z = s.v > 0 ? -1.571 : 1.571;
    });
    drops.forEach((m, i) => {
      const d = e.drops?.[i];
      m.visible = marks[i].visible = !!d;
      if (!d) return;
      m.position.set(d.x + (d.t < 0.55 ? Math.sin(t * 60) * 0.05 : 0), d.y + 0.6, 0.1);
      marks[i].visible = d.t < 0.6;
      marks[i].position.set(d.x, F + 4.5, 0.2);
    });
    streaks.forEach((m, i) => {
      m.visible = !!e.wind;
      const u = (((t * (0.7 + (i % 5) * 0.12) * (e.wind || 1) + i * 0.137) % 1) + 1) % 1;
      m.position.set(L + u * (R - L), F + 0.4 + ((i * 0.77) % 7), 0.5 + (i % 3) * 0.3);
    });
    frost.visible = (e.frost ?? 0) > 0.02;
    frost.position.set(e.side < 0 ? R - 1.1 : L + 1.1, F + 5, 0.4);
    (frost.material as THREE.MeshBasicMaterial).opacity = (e.frost ?? 0) * (0.3 + Math.sin(t * 20) * 0.05);
  };
};
