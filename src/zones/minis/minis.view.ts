/** 중간보스의 모델. 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다. */
import * as THREE from 'three';
import type { View } from '../../view/entity.ts';
import { MAT, canvas, mesh, tex } from '../../view/kit.ts';
import { B, addMat, dcl, deckReel, glowSprite, grp } from '../../view/parts.ts';
import { textTex } from '../../view/parts.ts';
import { COLD, GONE } from './ladle.ts';
import { HALF } from './projector.ts';
import { LANES } from './stereo.ts';

const lampMat = () => new THREE.MeshBasicMaterial({ color: '#333' });
const jolt = (e: any) => (e.flash > 0 ? (Math.random() - 0.5) * 0.28 : 0);

const gripView: View = ({ e, g }) => {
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
const dubView: View = ({ e, g }) => {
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

const tensionView: View = ({ e, g }) => {
  const make = (c1: string, c2: string, eyeC: string) => {
    const r = deckReel(1.25, c1, c2);
    r.scale.z = 7;
    const rim = B();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283;
      rim.box(Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0, 0.2, 0.2, 0.9, c1, 0.04);
    }
    const spin = grp(r, mesh(rim)),
      face = new THREE.Group(),
      fb = B();
    fb.cyl(0, 0, 0.5, 0.52, 0.16, 'z', '#1c1210', 24);
    face.add(mesh(fb));
    const lm = lampMat();
    for (const x of [-0.18, 0.18]) {
      const q = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), lm);
      q.position.set(x, 0.06, 0.62);
      face.add(q);
    }
    lm.color.set(eyeC);
    const spark = glowSprite('#ffcf5a', 3.4, 0);
    spark.position.set(0, -1.1, 0.8);
    g.add(spin, face, spark);
    return { spin, face, lm, spark, eyeC };
  };
  const A = make('#efe0c0', '#6b3018', '#ffb23c'),
    Bq = make('#6b3018', '#efe0c0', '#ff7a4a'),
    mat = new THREE.MeshStandardMaterial({
      color: '#7a3c1c',
      roughness: 0.2,
      metalness: 0.4,
      side: THREE.DoubleSide,
      emissive: '#ff5a1c',
      emissiveIntensity: 0.1,
    }),
    tape = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat),
    hot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), addMat('#ff8a3c', 0.5));
  g.add(tape, hot);
  return t => {
    g.visible = !e.dead;
    if (!e.a) return;
    for (const [q, m] of [
      [e.a, A],
      [e.b, Bq],
    ] as const) {
      const wind = e.wind && (e.mode === 'clash' || q === (e.who ? e.b : e.a));
      const dz = q.dz > 0;
      m.spin.position.set(q.x + jolt(e) + (wind ? Math.sin(t * 70) * 0.05 : 0), q.y, 0);
      m.spin.rotation.z = -q.rot;
      m.face.position.set(q.x, q.y, 0);
      m.face.rotation.z = dz ? Math.sin(t * 9) * 0.5 : 0;
      m.lm.color.set(e.flash > 0 ? '#fff' : dz ? '#6dffb0' : wind ? '#ff2f1f' : m.eyeC);
      m.spark.position.set(q.x, q.y - 1.1, 0.8);
      m.spark.material.opacity = wind ? 0.5 + Math.random() * 0.5 : 0;
    }
    const dx = e.b.x - e.a.x,
      dy = e.b.y - e.a.y,
      len = Math.hypot(dx, dy);
    for (const m of [tape, hot]) {
      m.position.set((e.a.x + e.b.x) / 2, (e.a.y + e.b.y) / 2, m === hot ? 0.25 : 0);
      m.rotation.z = Math.atan2(dy, dx);
    }
    const L = e.line ?? 0;
    tape.scale.set(len, 0.16 + (L === 1 ? 0.06 : 0), 1);
    mat.emissiveIntensity = L === 1 ? 1.6 : L ? 0.7 + Math.sin(t * 40) * 0.5 : 0.12;
    hot.visible = L === 1;
    hot.scale.set(len, 0.5 + Math.random() * 0.2, 1);
  };
};

const keeperView: View = ({ e, g }) => {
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

const stereoView: View = ({ e, g }) => {
  const make = (ch: string, col: string) => {
    const b = B();
    b.box(0, 0.8, 0, 1.7, 1.6, 1.2, '#e9e6df', 0.16)
      .box(0, 0.8, 0.6, 1.5, 1.4, 0.08, '#23202c', 0.1)
      .cyl(0, 0.66, 0.66, 0.5, 0.12, 'z', '#4c4760', 28)
      .cyl(0, 0.66, 0.72, 0.34, 0.1, 'z', '#23202c', 24, 0.24);
    for (const s of [-1, 1])
      b.cyl(s * 0.5, 1.26, 0.66, 0.13, 0.1, 'z', '#a49fb8', 14).tri([s * 0.5, 1.6, 0], [s * 0.85, 2.05, 0], [s * 0.85, 1.55, 0], '#cfccc6');
    const lm = new THREE.MeshBasicMaterial({ color: col }),
      cone = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), lm),
      let1 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.34), new THREE.MeshBasicMaterial({ map: textTex([ch], col, '#16131f') })),
      glow = glowSprite(col, 3.4, 0.6);
    cone.position.set(0, 0.66, 0.8);
    let1.position.set(0, 1.26, 0.72);
    glow.position.set(0, 0.7, 1);
    const q = grp(mesh(b), cone, let1, glow);
    g.add(q);
    return { q, lm, glow, col, cone };
  };
  const Lq = make('L', '#3fd6ff'),
    Rq = make('R', '#ff5ac0'),
    W = (e.x2 - e.x1) / LANES,
    lamps = [...Array(LANES)].map((_, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(W - 0.5, 0.12, 2.2), new THREE.MeshBasicMaterial({ color: '#2a2636' })),
        c = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.1, 11), addMat('#ff5ac0', 0.4));
      m.position.set(e.room.x + e.x1 + (i + 0.5) * W, e.room.y + 3.03, 0.35);
      c.position.set(m.position.x, e.room.y + 8.5, 0.5);
      g.add(m, c);
      return { m, c };
    });
  return t => {
    g.visible = !e.dead;
    if (!e.l) return;
    for (const [p, v] of [
      [e.l, Lq],
      [e.r, Rq],
    ] as const) {
      v.q.position.set(p.x + jolt(e), p.y, v === Lq ? 0.05 : -0.05);
      v.q.rotation.z = e.grey ? Math.sin(t * 20 + (v === Lq ? 0 : 1)) * 0.08 : Math.sin(t * 2.4) * 0.06;
      v.lm.color.set(e.flash > 0 ? '#fff' : e.grey || e.stun > 0 ? '#b9b6c4' : v.col);
      v.glow.material.color.copy(v.lm.color);
      v.glow.material.opacity = e.grey ? 0.15 : 0.6;
      v.cone.scale.setScalar(1 + Math.max(0, Math.sin(t * 14)) * 0.35);
    }
    lamps.forEach(({ m, c }, i) => {
      const show = e.on && e.mode === 'pan',
        lit = show && e.lamp === i,
        hot = show && e.blast >= 0 && e.blast !== i;
      m.visible = !!e.on;
      (m.material as THREE.MeshBasicMaterial).color.set(lit ? '#6dffb0' : hot ? '#ff5ac0' : show ? '#4a4460' : '#2a2636');
      c.visible = hot;
      (c.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.random() * 0.2;
      (c.material as THREE.MeshBasicMaterial).color.set(i % 2 ? '#ff5ac0' : '#3fd6ff');
    });
  };
};

/** 분류기의 무늬 셋. 색과 모양이 함께 다르다 */
const MARKS = ['#ff5a3c', '#3fd6ff', '#ffd04a'].map((col, i) =>
  tex(
    canvas(96, 96, g => {
      g.fillStyle = '#fff4da';
      g.fillRect(0, 0, 96, 96);
      g.fillStyle = col;
      g.strokeStyle = '#2a1a17';
      g.lineWidth = 6;
      g.beginPath();
      if (i === 0) g.arc(48, 48, 30, 0, 7);
      else if (i === 1) g.rect(20, 20, 56, 56);
      else {
        g.moveTo(48, 14);
        g.lineTo(82, 78);
        g.lineTo(14, 78);
        g.closePath();
      }
      g.fill();
      g.stroke();
    }),
  ),
);
const plate = (w: number, h: number) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: MARKS[0] }));
const pool = <T extends THREE.Object3D>(g: THREE.Group, n: number, make: () => T) =>
  [...Array(n)].map(() => {
    const m = make();
    m.visible = false;
    g.add(m);
    return m;
  });
const column = (col: string, a: number, w: number, h: number) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), addMat(col, a));

const sorterView: View = ({ e, g }) => {
  const b = B();
  b.box(0, 1.35, 0, 2.6, 2.5, 1.7, '#d9a23a', 0.16)
    .box(0, 2.75, 0, 1.7, 0.5, 1.2, '#3a2620', 0.08)
    .box(0, 0.12, 0, 2.9, 0.24, 1.9, '#3a2620', 0.06);
  for (const s of [-1, 1]) b.cyl(s * 1.1, 0.95, 0.9, 0.3, 0.12, 'z', '#8d8073', 18).box(s * 1.36, 1.6, 0, 0.12, 1.4, 1, '#c9502a', 0.04);
  const body = grp(mesh(b)),
    m = B(),
    lid = B();
  m.box(0, 0, 0, 1.5, 1.05, 0.1, '#140c08', 0.05);
  const mouth = grp(mesh(m));
  mouth.position.set(0, 0.95, 0.86);
  lid.box(0, -0.5, 0, 1.62, 1.1, 0.12, '#c9502a', 0.05).box(0, -0.86, 0.08, 0.9, 0.1, 0.06, '#efe3c6', 0.02);
  const flap = grp(mesh(lid));
  flap.position.set(0, 1.5, 0.95);
  const face = plate(0.9, 0.9),
    glow = glowSprite('#fff', 3, 0.5),
    heart = glowSprite('#6dffb0', 3.4, 0);
  face.position.set(0, 2.2, 0.9);
  glow.position.set(0, 2.2, 1.1);
  heart.position.set(0, 0.95, 1.3);
  body.add(mouth, flap, face, glow, heart);
  g.add(body);
  const boxes = pool(g, 6, () => {
      const q = B();
      q.box(0, 0.5, 0, 1, 1, 0.95, '#c49a64', 0.05).box(0, 0.5, 0, 0.16, 1.03, 0.98, '#7a3a1c', 0.02);
      const f = plate(0.66, 0.66),
        r = grp(mesh(q), f);
      f.position.set(0, 0.5, 0.5);
      r.userData = { f };
      return r;
    }),
    pads = pool(g, 5, () => {
      const q = B();
      q.box(0, 0.35, 0, 2.3, 0.7, 1.5, '#8d8073', 0.08)
        .cyl(0, 3, 0, 0.3, 5, 'y', '#5a4a40', 14)
        .box(0, 0.02, 0, 2.1, 0.08, 1.3, '#c9502a', 0.02);
      return mesh(q) as THREE.Object3D;
    }),
    shade = pool(g, 5, () => column('#ff5a3c', 0.22, 2.4, 6));
  const COL = ['#ff5a3c', '#3fd6ff', '#ffd04a'];
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3);
    body.position.set(e.x + jolt(e), e.y + (e.mode === 'load' ? Math.abs(Math.sin(t * 16)) * 0.06 : 0), 0);
    body.rotation.y = -e.side * 0.35;
    (face.material as THREE.MeshBasicMaterial).map = MARKS[e.c];
    face.visible = e.mode === 'load' || Math.sin(t * 3) > -0.6;
    glow.material.color.set(COL[e.c]);
    glow.material.opacity = e.mode === 'load' ? 0.5 + Math.sin(t * 8) * 0.15 : 0.12;
    flap.rotation.x = -(e.open ?? 0) * 2;
    heart.material.opacity = (e.open ?? 0) * 0.85;
    boxes.forEach((m, i) => {
      const q = e.box?.[i];
      m.visible = !!q;
      if (!q) return;
      m.position.set(q.x, F + (q.back ? 0.4 : 0), 0.1);
      m.rotation.z = q.back ? -t * 14 * e.side : 0;
      (m.userData.f.material as THREE.MeshBasicMaterial).map = MARKS[q.c];
    });
    pads.forEach((m, i) => {
      const q = e.pads?.[i],
        k = q ? (q.t < 0.45 ? 0 : q.t < 0.55 ? (q.t - 0.45) * 10 : q.t < 0.72 ? 1 : Math.max(0, 1 - (q.t - 0.72) * 5)) : 0;
      m.visible = !!q;
      shade[i].visible = !!q && q.t < 0.55;
      if (!q) return;
      m.position.set(q.x, F + (1 - k) * 8.5, 0);
      shade[i].position.set(q.x, F + 3, 0.3);
    });
  };
};

const fanView: View = ({ e, g }) => {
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

const shredderView: View = ({ e, g }) => {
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

const meterView: View = ({ e, g }) => {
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

const projectorView: View = ({ e, g }) => {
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

const ladleView: View = ({ e, g }) => {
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

const VIEWS: Record<string, View> = {
  grip: gripView,
  dub: dubView,
  tension: tensionView,
  keeper: keeperView,
  stereo: stereoView,
  sorter: sorterView,
  fan: fanView,
  shredder: shredderView,
  meter: meterView,
  projector: projectorView,
  ladle: ladleView,
};
export const miniView: View = c => VIEWS[c.e.k](c);
void MAT;
