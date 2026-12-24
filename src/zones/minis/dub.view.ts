import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt } from '../../view/miniparts.ts';

const ghost = (col: string) => {
  const b = B();
  b.box(0, 0.6, 0, 0.62, 0.5, 0.3, '#fff', 0.07)
    .box(0, 1.08, 0, 0.6, 0.44, 0.34, '#fff', 0.08)
    .box(-0.15, 0.14, 0, 0.18, 0.24, 0.26, '#fff', 0.04)
    .box(0.15, 0.14, 0, 0.18, 0.24, 0.26, '#fff', 0.04);
  const m = new THREE.Mesh(b.geo(), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.62, depthWrite: false })),
    r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.09, 6, 26), addMat(col, 0.8));
  r.rotation.x = 1.45;
  r.position.y = 0.65;
  const q = grp(m, r);
  q.userData = { r };
  return q;
};
/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.box(0, 1.1, 0, 2.5, 2.2, 1.3, '#c4d3d6', 0.14)
    .box(0, 1.1, 0.62, 2.3, 1.96, 0.12, '#1a2a30', 0.06)
    .box(0, 2.28, 0, 1.5, 0.2, 0.9, '#35c9dd', 0.05);
  for (let i = 0; i < 6; i++) b.box(-0.95 + i * 0.38, 0.27, 0.72, 0.3, 0.16, 0.12, i === 2 ? '#ff4a36' : '#eafcff', 0.03);
  for (const s of [-1, 1]) b.cyl(s * 0.9, -0.05, 0, 0.16, 0.3, 'y', '#2a3a40', 12).box(s * 1.35, 1.2, 0, 0.18, 1.2, 0.8, '#1d4954', 0.05);
  const body = grp(mesh(b)),
    reels = [-0.58, 0.58].flatMap(x =>
      [-0.24, 0.24].map(d => {
        const r = deckReel(0.2, '#eafcff', '#0b5a6a');
        r.position.set(x + d, 1.28, 0.78);
        body.add(r);
        return r;
      }),
    );
  const doors = [-1, 1].map(s => {
    const q = B();
    q.box(s * 0.55, 0, 0, 1.08, 1.02, 0.1, '#5a7a84', 0.04).box(s * 0.55, 0.05, 0.05, 0.8, 0.5, 0.04, '#0a1a20', 0.03);
    const m = grp(mesh(q));
    m.position.set(s * -1.13 + (s > 0 ? 0 : 0), 1.22, 0.9);
    m.position.x = s > 0 ? 0.02 : -0.02;
    body.add(m);
    return m;
  });
  const lm = lampMat(),
    rec = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), lm),
    glow = glowSprite('#ff2f1f', 2.4, 0.8),
    core = glowSprite('#6dffb0', 3, 0);
  rec.position.set(0, 2.5, 0.3);
  glow.position.set(0, 2.5, 0.6);
  core.position.set(0, 1.2, 1.1);
  body.add(rec, glow, core);
  const G3 = ['#3fe6ff', '#ff6ad0', '#ffd04a'].map(ghost);
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 9), addMat('#35e6ff', 0.14));
  g.add(body, mark, ...G3);
  return (t, dt) => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3);
    body.position.set(e.x + jolt(e), e.y, 0);
    body.rotation.z = Math.sin(t * 1.8) * 0.04;
    const on = e.lamp === 1;
    lm.color.set(e.flash > 0 ? '#fff' : on ? (Math.sin(t * 16) > -0.3 ? '#ff2f1f' : '#5a100a') : e.lamp === 2 ? '#6dffb0' : '#3a4a50');
    glow.material.color.copy(lm.color);
    glow.material.opacity = on || e.lamp === 2 ? 0.8 : 0.1;
    const k = e.stun > 0 ? 1 : e.open || 0;
    doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * k * -1.9));
    core.material.opacity = k * 0.8;
    reels.forEach(r => (r.rotation.z -= dt * (on ? 5 : e.mode === 'play' ? 14 : 1)));
    mark.visible = e.mode === 'move';
    mark.position.set(e.tx ?? e.x, F + 4.5, 0.1);
    G3.forEach((q, i) => {
      const c = e.copies?.[i];
      q.visible = !!c;
      if (!c) return;
      q.position.set(c[0] + Math.sin(t * 40 + i) * 0.03, c[1], 0.1);
      q.userData.r.visible = !!c[2];
      q.userData.r.rotation.z = t * 30;
    });
  };
};
