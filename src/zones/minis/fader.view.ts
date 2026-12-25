import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { MAT, mesh } from '../../view/kit.ts';
import { B, addMat, glowSprite, grp } from '../../view/parts.ts';
import { crestPool } from '../../view/crest.ts';
import { column, jolt, pool } from '../../view/miniparts.ts';
import { LANES } from './fader.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g, sim }) => {
  const b = B(),
    knobs = B(),
    blade = B();
  b.box(0, 0.95, -0.1, 4.2, 1.7, 1.5, '#3a3f50', 0.16)
    .box(0, 1.5, 0.68, 3.9, 0.5, 0.1, '#14161e', 0.03)
    .box(0, 0.62, 0.68, 3.9, 0.95, 0.08, '#c9cfde', 0.04)
    .box(0, 1.86, -0.1, 4.5, 0.2, 1.7, '#c3cfee', 0.05)
    .cyl(-1.7, 2.1, 0, 0.16, 0.5, 'y', '#22252f', 14)
    .cyl(1.7, 2.1, 0, 0.16, 0.5, 'y', '#22252f', 14);
  for (let i = 0; i < 8; i++) knobs.box(-1.72 + i * 0.49, 0.62, 0.74, 0.06, 0.74, 0.03, '#2c3248', 0.01);
  // 속을 덮고 도는 날
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283;
    for (let k = 1; k <= 4; k++)
      blade.box(Math.cos(a) * k * 0.2, 0, Math.sin(a) * k * 0.2, 0.2, 0.1, 0.2, k > 2 ? '#eef4ff' : '#8d95aa', 0.02);
  }
  const caps = Array.from({ length: 8 }, (_, i) => {
      const q = B();
      q.box(0, 0, 0, 0.34, 0.2, 0.2, i === 7 ? '#e2622b' : '#22252f', 0.04).box(0, 0, 0.11, 0.3, 0.04, 0.01, '#fff', 0);
      const m = mesh(q);
      m.position.set(-1.72 + i * 0.49, 0.6, 0.84);
      return m;
    }),
    leds = Array.from({ length: 8 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.02), new THREE.MeshBasicMaterial({ color: '#6dffb0' }));
      m.position.set(-1.72 + i * 0.49, 1.5, 0.74);
      return m;
    }),
    fans = [-1, 0, 1].map(s => {
      const m = mesh(blade, MAT.metal);
      m.position.set(s * 1.35, -0.04, 0.1);
      return m;
    }),
    blur = [-1, 0, 1].map(s => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.14, 26), addMat('#cfe0ff', 0.2));
      m.position.set(s * 1.35, -0.04, 0.1);
      return m;
    }),
    core = glowSprite('#6dffb0', 5, 0),
    body = grp(mesh(b), mesh(knobs), ...caps, ...leds, ...fans, ...blur, core);
  core.position.set(0, 0.1, 1.2);
  const cb = B();
  cb.cyl(0, 0.5, 0, 0.05, 1, 'y', '#1b1d26', 6);
  const cords = [-1.7, 1.7].map(x => {
    const m = mesh(cb);
    m.position.set(x, 2.3, 0);
    body.add(m);
    return m;
  });
  g.add(body);
  const lanes = pool(g, LANES, () => {
      const q = B();
      q.box(0, 0.95, 0, 1, 1.9, 1.8, '#c9cfde', 0.05).box(0, 1.6, 0.92, 0.86, 0.12, 0.03, '#e2622b', 0.01);
      return mesh(q);
    }),
    warn = pool(g, LANES, () => column('#ff6a5a', 0.25, 1, 1)),
    draw = crestPool(g, 12, 3, '#9fc0ff');
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3),
      L = e.room.x + e.x1,
      w = (e.x2 - e.x1) / LANES,
      still = sim.still > 0,
      low = e.mode === 'clip';
    body.position.set(e.x + jolt(e), e.y + (low ? 0 : Math.sin(t * 1.6) * 0.08), 0);
    body.rotation.z = low ? 0.05 : Math.sin(t * 1.1) * 0.02;
    fans.forEach((m, i) => {
      m.rotation.y = low ? 0.4 * i : t * 24;
      m.visible = (e.open ?? 0) < 0.9;
      m.scale.setScalar(1 - (e.open ?? 0) * 0.6);
    });
    blur.forEach(m => (m.visible = !still && !low));
    core.material.opacity = (e.open ?? 0) * 0.85;
    const hp = (e.hp ?? 30) / (e.max ?? 30);
    leds.forEach((m, i) => {
      const lv = low ? 1 : 0.25 + 0.75 * Math.abs(Math.sin(t * (4 + (i % 3)) + i * 1.3));
      m.scale.y = lv;
      m.material.color.set(i / 8 >= hp ? '#3a2226' : low ? '#ff4a36' : lv > 0.85 ? '#ffb23c' : '#6dffb0');
    });
    caps.forEach((m, i) => (m.position.y = 0.6 + (low ? -0.3 : Math.sin(t * 1.3 + i) * 0.26)));
    cords.forEach(m => {
      m.scale.y = low ? 0.6 : 14;
    });
    lanes.forEach((m, i) => {
      const u = e.lane?.[i] ?? 9,
        up = u < 0 || u > 0.34 ? 0 : Math.min(1, u / 0.05) * (1 - Math.max(0, (u - 0.24) / 0.1));
      m.visible = up > 0.02;
      m.position.set(L + (i + 0.5) * w, F, 0);
      m.scale.set(w - 0.5, up, 1);
      const q = warn[i];
      q.visible = u < 0 && u > -0.6;
      q.position.set(L + (i + 0.5) * w, F + 0.95, 0.5);
      q.scale.set(w - 0.5, 1.9, 1);
      (q.material as THREE.MeshBasicMaterial).opacity = 0.08 + (0.6 + u) * 0.45;
    });
    draw(
      ((e.waves ?? []) as { c: typeof e }[]).map(q => q.c),
      still,
      t,
    );
  };
};
