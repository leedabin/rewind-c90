/** 중간보스의 모델. 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다. */
import * as THREE from 'three';
import type { View } from '../../view/entity.ts';
import { MAT, mesh } from '../../view/kit.ts';
import { B, addMat, dcl, deckReel, glowSprite, grp } from '../../view/parts.ts';
import { textTex } from '../../view/parts.ts';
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

const VIEWS: Record<string, View> = { grip: gripView, dub: dubView, tension: tensionView, keeper: keeperView, stereo: stereoView };
export const miniView: View = c => VIEWS[c.e.k](c);
void MAT;
