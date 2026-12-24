import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt } from '../../view/miniparts.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.cyl(0, 1.75, 0, 0.72, 0.7, 'y', '#d99a2e', 24)
    .cyl(0, 2.2, 0, 0.46, 0.3, 'y', '#3a2620', 20)
    .box(0, 1.72, 0.62, 0.92, 0.5, 0.3, '#2a1a17', 0.08);
  for (let i = 0; i < 6; i++) b.box(Math.cos(i * 1.047) * 0.73, 1.75, Math.sin(i * 1.047) * 0.73, 0.16, 0.5, 0.16, '#2a1a17', 0.03);
  const body = grp(mesh(b)),
    lm = lampMat(),
    eye = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), lm),
    glow = glowSprite('#ff4a36', 2.6, 0.8);
  eye.position.set(0, 1.72, 0.78);
  glow.position.set(0, 1.72, 1);
  body.add(eye, glow);
  // 손가락 넷. 마디 두 개로 접힌다
  const jaws = [-1, 1].flatMap(s =>
    [-0.35, 0.4].map(z => {
      const up = B(),
        lo = B();
      up.box(s * 0.42, -0.02, 0, 0.95, 0.3, 0.34, '#e2622b', 0.08).cyl(0, 0, 0, 0.2, 0.4, 'z', '#8d8073', 14);
      lo.box(0, -0.5, 0, 0.3, 1.05, 0.32, '#c9502a', 0.07)
        .box(-s * 0.16, -1, 0, 0.42, 0.2, 0.3, '#d8cdb8', 0.04)
        .cyl(0, 0, 0, 0.17, 0.38, 'z', '#8d8073', 14);
      const U = grp(mesh(up)),
        W = grp(mesh(lo));
      W.position.x = s * 0.85;
      U.add(W);
      U.position.set(s * 0.42, 1.42, z);
      body.add(U);
      return { U, W, s };
    }),
  );
  const c = B();
  c.cyl(0, 0.5, 0, 0.09, 1, 'y', '#6d5f5c', 8);
  const cable = mesh(c),
    t1 = B();
  t1.box(0, 0, 0, 2, 0.6, 1.4, '#3a2620', 0.08).box(0, 0.05, 0.72, 1.5, 0.24, 0.05, '#e7ab3c', 0.02);
  const trolley = mesh(t1),
    beam = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1), addMat('#ff5a3c', 0.12));
  g.add(body, cable, trolley, beam);
  const waves = [0, 1].map(() => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 1.8), addMat('#ffb23c', 0.7));
    g.add(m);
    return m;
  });
  const COL = ['#ffe2a8', '#ff2f1f', '#ff9a1f', '#38a8ff'];
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3),
      top = F + 10.6,
      stuck = e.mode === 'drop' && e.k2,
      k = e.light ?? 0,
      q = e.stun > 0 || stuck ? 1 : 0;
    body.position.set(e.x + jolt(e) + (k === 1 && e.y > F + 6 ? Math.sin(t * 60) * 0.06 : 0), e.y, 0);
    body.rotation.z =
      e.mode === 'low' || e.mode === 'high' ? -e.side * 0.14 : Math.sin(t * 2) * 0.03 + (e.stun > 0 ? Math.sin(t * 26) * 0.1 : 0);
    lm.color.set(e.flash > 0 ? '#fff' : q ? '#6dffb0' : COL[k]);
    glow.material.color.copy(lm.color);
    glow.material.opacity = k || q ? 0.8 : 0.35;
    jaws.forEach(j => {
      const o = stuck || e.stun > 0 ? 0.75 : e.mode === 'toss' ? 0.6 : k === 1 ? 0.45 : 0.12;
      j.U.rotation.z = j.s * (o * 0.7 - 0.3);
      j.W.rotation.z = j.s * (o * 0.5);
    });
    cable.position.set(e.x, e.y + 2.2, 0);
    cable.scale.y = Math.max(0.1, top - e.y - 2.2);
    trolley.position.set(e.x, top, 0);
    const warn = e.mode === 'drop' && !stuck && e.y > F + 4;
    beam.visible = warn;
    beam.position.set(e.x, (F + e.y) / 2, 0.2);
    beam.scale.y = e.y - F;
    waves.forEach((m, i) => {
      const w = e.waves?.[i];
      m.visible = !!w;
      if (w) m.position.set(w.x, F + 0.4, 0);
    });
  };
};
