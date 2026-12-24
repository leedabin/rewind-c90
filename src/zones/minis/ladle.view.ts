import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt, pool, column } from '../../view/miniparts.ts';
import { COLD, GONE } from './ladle.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.cyl(0, 0.95, 0, 1.3, 1.7, 'y', '#4a4048', 30, 1.05)
    .cyl(0, 1.85, 0, 1.38, 0.2, 'y', '#6d5f68', 30)
    .box(0, 1.9, 0, 3, 0.16, 0.3, '#2a2226', 0.04);
  for (const s of [-1, 1]) b.cyl(s * 1.45, 1.4, 0, 0.2, 0.3, 'x', '#c9502a', 14).box(s * 1.5, 2.2, 0, 0.14, 1.7, 0.2, '#2a2226', 0.03);
  for (let i = 0; i < 8; i++) b.box(Math.cos(i * 0.785) * 1.22, 1.1, Math.sin(i * 0.785) * 1.22, 0.16, 0.16, 0.16, '#8d8073', 0.03);
  const pot = grp(mesh(b)),
    melt = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.08, 28), new THREE.MeshBasicMaterial({ color: '#ff9a2c' })),
    glow = glowSprite('#ff7a1f', 4.6, 0.6),
    lm = lampMat(),
    core = glowSprite('#6dffb0', 3.6, 0);
  melt.position.y = 1.9;
  glow.position.set(0, 2.1, 0.4);
  core.position.set(0, 1.1, 1.4);
  for (const s of [-1, 1]) {
    const q = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), lm);
    q.position.set(s * 0.42, 1.2, 1.12);
    pot.add(q);
  }
  pot.add(melt, glow, core);
  const cb = B();
  cb.cyl(0, 0.5, 0, 0.08, 1, 'y', '#6d5f5c', 8);
  const chain = mesh(cb),
    stream = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1, 0.7), new THREE.MeshBasicMaterial({ color: '#ffb23c' })),
    warn = column('#ff7a1f', 0.2, 1, 1);
  g.add(pot, chain, stream, warn);
  const hot = new THREE.Color('#ff7a1f'),
    dark = new THREE.Color('#2c2226'),
    pools = pool(g, 10, () => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(1.2, 20, 10, 0, 6.283, 0, 1.571),
        new THREE.MeshStandardMaterial({ color: '#2c2226', roughness: 0.5, metalness: 0.6, emissive: '#ff5a10' }),
      );
      return m;
    }),
    shot = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.55),
      new THREE.MeshStandardMaterial({ color: '#3a2e34', roughness: 0.4, metalness: 0.7, emissive: '#ff5a10', emissiveIntensity: 0.5 }),
    );
  g.add(shot);
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + 3,
      down = e.mode === 'down' || e.stun > 0;
    pot.position.set(e.x + jolt(e) + (e.mode === 'dunk' && e.y > F + 6 ? Math.sin(t * 60) * 0.06 : 0), e.y, 0);
    pot.rotation.z = (e.tilt ?? 0) * 0.5 + (down ? Math.sin(t * 14) * 0.05 : Math.sin(t * 1.6) * 0.04);
    chain.position.set(e.x, e.y + 3, 0);
    chain.scale.y = Math.max(0.1, F + 27 - e.y);
    lm.color.set(e.flash > 0 ? '#fff' : down ? '#6dffb0' : e.mode === 'dunk' || e.mode === 'swing' ? '#ff2f1f' : '#ffcf5a');
    core.material.opacity = (e.open ?? 0) * 0.9;
    stream.visible = e.stream !== null && e.stream !== undefined;
    warn.visible = (e.mode === 'pour' && !stream.visible) || (e.mode === 'dunk' && e.y > F + 6);
    if (stream.visible) {
      stream.position.set(e.stream, (F + e.y) / 2 + 0.6, 0);
      stream.scale.set(1 + Math.sin(t * 40) * 0.12, e.y - F + 1.4, 1);
    }
    warn.position.set(e.x, (F + e.y) / 2, 0.2);
    warn.scale.set(e.mode === 'dunk' ? 2.7 : 0.8, e.y - F, 1);
    pools.forEach((m, i) => {
      const q = e.pools?.[i];
      m.visible = !!q;
      if (!q) return;
      const k = Math.min(1, q.t / COLD),
        fade = q.t > GONE - 1 ? 0.6 + Math.sin(t * 24) * 0.4 : 1;
      m.position.set(q.x, F, 0);
      m.scale.set(1, (0.22 + k * 0.4) * fade, 0.8);
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.color.copy(hot).lerp(dark, k);
      mat.emissiveIntensity = k < 1 ? 2.4 * (1 - k * 0.7) : 0.12;
    });
    shot.visible = !!e.shot;
    if (e.shot) {
      shot.position.set(e.shot.x, e.shot.y, 0.2);
      shot.rotation.set(t * 9, t * 7, 0);
    }
  };
};
