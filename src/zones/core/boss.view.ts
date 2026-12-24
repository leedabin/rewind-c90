import type { Of } from '../../things/index.ts';
import * as THREE from 'three';
import type { View } from '../../view/entity.ts';
import { mesh, MAT } from '../../view/kit.ts';
import { B, addMat, dcl, deckReel, glowSprite, grp, laserTex } from '../../view/parts.ts';

export const bossView: View<Of<'boss'>> = ({ e, g, sim }) => {
  const b = B(),
    m = B(),
    body = new THREE.Group();
  b.box(0, 0.5, -0.2, 4, 2.5, 1.6, '#4a3438', 0.16)
    .box(0, 0.5, 0.62, 3.7, 2.2, 0.1, '#1c1012', 0.1)
    .box(0, 1.85, -0.2, 3, 0.4, 1.2, '#75595a', 0.1)
    .box(0, -0.92, 0.1, 3, 0.5, 1.3, '#75595a', 0.1);
  for (const s of [-1, 1])
    b.box(s * 2.15, 0.5, -0.1, 0.4, 1.7, 1.2, '#d3352a', 0.08).cyl(s * 1.1, 2.35, -0.2, 0.05, 0.8, 'y', '#8d8073', 6);
  m.box(0, -1.3, 0.1, 1.5, 0.5, 0.9, '#d8cdb8', 0.1).box(0, -1.5, 0.1, 0.5, 0.3, 0.7, '#efe6d6', 0.05);
  for (let i = 0; i < 5; i++) m.box(-1.1 + i * 0.55, -1.12, 0.72, 0.3, 0.34, 0.16, '#d8cdb8', 0.03);
  body.add(mesh(b), mesh(m, MAT.metal), dcl('bigvu', 1.7, 0.62, 0, -0.32, 0.7));
  const eyes = [-1, 1].map(s => {
    const r = deckReel(0.74, '#efe0c0', '#2a0c0a');
    r.position.set(s * 0.95, 0.78, 0.76);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), new THREE.MeshBasicMaterial({ color: '#ff4a36' })),
      l = glowSprite('#ff4a36', 2.8, 0.8);
    p.position.set(s * 0.95, 0.78, 0.9);
    l.position.set(s * 0.95, 0.78, 1.1);
    body.add(r, p, l);
    return { r, p, l, s };
  });
  const br = B();
  for (const s of [-1, 1]) br.tri([s * 0.25, 1.62, 0.95], [s * 1.7, 1.95, 0.95], [s * 0.35, 1.36, 0.95], '#1c1012');
  body.add(new THREE.Mesh(br.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
  const cab = [];
  for (let i = 0; i < 6; i++) {
    const c = B();
    c.cyl(0, -0.7, 0, 0.06, 1.4, 'y', i % 2 ? '#d3352a' : '#241416', 6);
    const q = grp(mesh(c));
    q.position.set(-1.7 + i * 0.68, -0.7, -0.5);
    body.add(q);
    cab.push(q);
  }
  const beam = new THREE.Group(),
    bm = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 12), new THREE.MeshBasicMaterial({ color: '#fff0ea' })),
    bg = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 12),
      new THREE.MeshBasicMaterial({
        map: laserTex(),
        color: '#ff3a24',
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
  bg.position.z = 0.1;
  beam.add(bm, bg);
  beam.position.y = -7.4;
  g.add(body, beam);
  const wv = [...Array(6)].map(() => {
      const w = B();
      w.box(0, 0.45, 0, 0.34, 0.9, 2, '#ff8a6a', 0.1);
      const q = new THREE.Mesh(w.geo(), addMat('#ff6a4a', 0.8));
      g.add(q);
      return q;
    }),
    bo = [...Array(8)].map(() => {
      const q = B();
      q.cyl(0, 0.45, 0, 0.4, 0.8, 'y', '#b32c22', 16)
        .cyl(0, 0.9, 0, 0.16, 0.14, 'y', '#d8cdb8', 10)
        .cyl(0, 0.45, 0, 0.42, 0.2, 'y', '#ffd24a', 16);
      const o = mesh(q);
      g.add(o);
      return o;
    });
  const wh = new THREE.Color('#fff');
  let fade = 2.6; // 쓰러진 뒤 몸이 남아 있는 시간
  return (t, dt) => {
    g.position.set(e.x, e.y, 0);
    const dead = e.dead;
    body.visible = !dead || (fade -= dt) > 0;
    if (!dead) fade = 2.6;
    const stuck = e.mode === 'slam' && e.k,
      ph = e.phase || 0;
    body.rotation.z = dead ? Math.sin(t * 50) * 0.15 : stuck ? Math.sin(t * 30) * 0.04 : Math.sin(t * 1.7) * 0.06;
    body.position.x = e.flash > 0 ? (Math.random() - 0.5) * 0.3 : 0;
    const ch = e.mode === 'slam' && e.mt < 0.75;
    body.position.y = ch ? Math.sin(t * 45) * 0.08 + 0.2 : 0;
    body.scale.setScalar(e.on || dead ? 1 : 0.96);
    const c = e.flash > 0 ? '#ffffff' : stuck ? '#6dffb0' : ['#ffb23c', '#ff7a2a', '#ff2a1a'][ph];
    eyes.forEach(q => {
      q.r.rotation.z += dt * q.s * (stuck ? 1 : 3 + ph * 4);
      q.p.material.color.set(e.on || dead ? c : '#3a0f0a');
      q.l.material.color.set(c);
      q.l.material.opacity = e.on || dead ? 0.8 : 0;
      const dx = sim.p.x - e.x,
        dy = sim.p.y - e.y,
        d = Math.hypot(dx, dy) || 1;
      q.p.position.x = q.s * 0.95 + (dx / d) * 0.2;
      q.p.position.y = 0.78 + (dy / d) * 0.16;
    });
    cab.forEach((q, i) => (q.rotation.z = Math.sin(t * 2.4 + i) * 0.3));
    beam.visible = !!e.beam;
    if (e.beam) {
      const k = e.beam.k;
      bm.visible = !!k;
      bm.scale.x = 0.8 + Math.random() * 0.4;
      bg.material.opacity = k ? 1 : 0.25;
      bg.scale.x = k ? 1 : 0.4;
    }
    wv.forEach((q, i) => {
      const w = e.waves?.[i];
      q.visible = !!w;
      if (w) {
        q.position.set(w.x - e.x, e.room.y + 3 - e.y, 0);
        q.scale.y = 0.8 + Math.random() * 0.5;
      }
    });
    const L = (e.bombs || []).filter(c => !c.dead);
    bo.forEach((q, i) => {
      const c = L[i];
      q.visible = !!c;
      if (c) {
        q.position.set(c.x - e.x, c.y - e.y, 0);
        q.rotation.z = c.ref ? t * 20 : 0;
        q.scale.setScalar(1 + 0.12 * Math.max(0, Math.sin(c.fuse * 20)));
      }
    });
  };
};
