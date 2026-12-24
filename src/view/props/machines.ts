import type { Of } from '../../things/index.ts';
import { one } from '../../things/thing.ts';
import * as THREE from 'three';
import { ABILITIES } from '../../abilities/index.ts';
import { SONGS } from '../../items/songs.ts';
import { laserOn, laserWarn, pressBox } from '../../engine/physics.ts';
import { G } from '../glyph.ts';
import type { Ent } from '../../engine/types.ts';
import type { View } from '../entity.ts';
import { MAT, canvas, mesh, tex } from '../kit.ts';
import { B, addMat, cm, dcl, deckReel, glowSprite, grp, laserTex, signTex } from '../parts.ts';

export const deckView: View<Of<'deck'>> = ({ e, g, sim, P, at, got }) => {
  const b = B(),
    gl = B();
  b.box(1, 1.75, -1.7, 3.2, 3.5, 1.2, '#e6d6b2', 0.12)
    .box(1, 2.55, -1.08, 2.9, 1.5, 0.08, '#2a1a17', 0.06)
    .box(1, 1.5, -1.08, 2.9, 0.12, 0.1, '#e2622b', 0.03)
    .box(1, 1.36, -1.08, 2.9, 0.1, 0.1, '#e7ab3c', 0.02)
    .box(1, 0.3, -1.5, 3.5, 0.5, 1.6, '#5a3828', 0.08);
  gl.box(1.6, 1.62 + 0.0, -1.02, 0.01, 0.01, 0.01, '#000', 0);
  g.add(mesh(b), dcl('keys', 1.6, 0.55, 0.45, 0.95, -1.08), dcl('vu', 1.1, 0.55, 1.85, 0.95, -1.08));
  const rr = [0.3, 1.7].map(x => {
    const q = deckReel(0.6, '#efe0c0', '#5b2d1c');
    q.position.set(x, 2.6, -0.98);
    g.add(q);
    return q;
  });
  const pl = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.28, 3), new THREE.MeshBasicMaterial({ color: '#6dffb0' }));
  pl.rotation.z = -Math.PI / 2;
  pl.position.set(1, 3.85, -1.3);
  const s = glowSprite('#6dffb0', 4.5, 0.45);
  s.position.set(1, 2.6, -0.6);
  const h = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.56), new THREE.MeshBasicMaterial()),
    hs = signTex(['{up} ●'], '#6dffb0', '#04140c'),
    hm2 = signTex(['{up} ●', '{down} ♪'], '#6dffb0', '#04140c');
  h.material.map = hs[0];
  h.position.set(1, 4.75, -0.6);
  g.add(pl, s, h);
  return (t, dt) => {
    at(0);
    rr.forEach((q, i) => (q.rotation.z -= dt * (1.2 + i * 0.4)));
    h.visible = !!e.near;
    const hm = (sim.save.mods.mixer ? hm2 : hs)[G.pad ? 1 : 0];
    if (h.material.map !== hm) h.material.map = hm;
    s.material.opacity = 0.35 + Math.sin(t * 2) * 0.08;
  };
};

export const doorView: View<Of<'door'>> = ({ e, g, sim, P, at, got }) => {
  const b = B(),
    n = Math.ceil(e.h);
  for (let i = 0; i < n; i++) b.box(e.w / 2, i + 0.5, 0, e.w - 0.06, 0.94, 2.7, i % 2 ? '#cbb68f' : '#b99c72', 0.06);
  const m = grp(mesh(b));
  for (let i = 0; i < n; i++) if (e.w > 1) m.add(dcl('stripes', e.w - 0.3, 0.36, e.w / 2, i + 0.5, 1.36));
  g.add(m);
  const l = B();
  l.box(e.w / 2, e.h + 0.1, 1.55, 0.5, 0.2, 0.1, '#fff', 0.02);
  const lm = new THREE.Mesh(l.geo(), new THREE.MeshBasicMaterial({ color: '#f00' }));
  g.add(lm);
  e.k ??= 0;
  return (t, dt) => {
    at(0);
    e.k += ((e.closed ? 0 : 1) - e.k) * Math.min(1, dt * 14);
    m.position.y = e.k * (e.h - 0.15);
    m.scale.y = 1 - e.k * 0.85;
    lm.material.color.set(e.closed && !e.after ? '#ff3a24' : e.openT > 0 && e.openT < 0.7 && Math.sin(t * 30) > 0 ? '#ff3a24' : '#6dffb0');
  };
};

/** 스위치에서 문까지 이어진 전구 줄. 누르면 켜지고, 남은 시간만큼만 켜져 있다가 문이 닫힐 때 모두 꺼진다. */
function doorWire(e: Of<'switch'>) {
  const d = one(e.room, 'door', q => q.key === e.door);
  if (!d) return null;
  const y = 0.1,
    up = d.y - e.y,
    cx = up ? d.x + d.w / 2 - e.x : (d.x < e.x ? d.x + d.w : d.x) - e.x,
    from = Math.sign(cx - 0.45) * 0.7 + 0.45;
  const pts: [number, number, number][] = [];
  for (let i = 0, n = Math.floor(Math.abs(cx - from) / 0.55); i <= n; i++) pts.push([from + ((cx - from) * i) / Math.max(1, n), y, 1.36]);
  for (let h = 0.55; h < up; h += 0.55) pts.push([cx, h, 1.58]);
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.2, 0.1), new THREE.MeshBasicMaterial(), pts.length),
    k = new THREE.Matrix4(),
    c = new THREE.Color();
  pts.forEach((p, i) => m.setMatrixAt(i, k.makeTranslation(...p)));
  m.frustumCulled = false;
  let shown = -1;
  const light = (n: number) => {
    if (n === shown) return;
    shown = n;
    for (let i = 0; i < pts.length; i++) m.setColorAt(i, c.set(i < n ? '#6dffb0' : '#5a2f1c').multiplyScalar(i < n ? 1.8 : 1));
    m.instanceColor!.needsUpdate = true;
  };
  light(0);
  return { m, light: (left: number) => light(Math.ceil(Math.max(0, left) * pts.length)) };
}

export const switchView: View<Of<'switch'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.box(0.45, 0.25, 0, 1.1, 0.5, 1, '#3a2620', 0.08).box(0.45, 0.52, 0, 0.8, 0.08, 0.8, '#cbb68f', 0.03);
  g.add(mesh(b));
  const c = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.3, 20),
    new THREE.MeshStandardMaterial({ color: '#e2622b', emissive: '#ff5a1c', emissiveIntensity: 0.8 }),
  );
  g.add(c);
  const s = glowSprite('#ff8a3c', 2.4, 0.5);
  s.position.set(0.45, 0.8, 0.4);
  g.add(s);
  const wire = doorWire(e);
  if (wire) g.add(wire.m);
  return t => {
    at(0);
    wire?.light(e.t / e.time);
    c.position.set(0.45, e.t > 0 ? 0.56 : 0.7, 0);
    c.material.emissive.set(e.t > 0 ? '#6dffb0' : '#ff5a1c');
    s.material.color.set(e.t > 0 ? '#6dffb0' : '#ff8a3c');
  };
};

export const laserView: View<Of<'laser'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  for (const y of [0.16, e.h - 0.16])
    b.box(0.5, y, 0, 0.7, 0.34, 1.1, '#3a2620', 0.06).cyl(0.5, y + (y < 1 ? 0.2 : -0.2), 0, 0.13, 0.12, 'y', '#ff8a6a', 10);
  g.add(mesh(b));
  const bm = new THREE.Mesh(new THREE.PlaneGeometry(0.2, e.h - 0.6), new THREE.MeshBasicMaterial({ color: '#ffd9cc' })),
    gl = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, e.h - 0.4),
      new THREE.MeshBasicMaterial({
        map: laserTex(),
        color: '#ff3a24',
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
  bm.position.set(0.5, e.h / 2, 0.02);
  gl.position.set(0.5, e.h / 2, 0.05);
  g.add(bm, gl);
  return () => {
    at(0);
    const on = laserOn(e, sim.t),
      w = laserWarn(e, sim.t);
    bm.visible = on;
    gl.visible = on || w;
    bm.scale.x = 0.8 + Math.random() * 0.4;
    gl.material.opacity = on ? 1 : 0.22;
  };
};

export const pressView: View<Of<'press'>> = ({ e, g, sim, P, at, got }) => {
  const s = B();
  // 막히는 폭이 눈에 보이도록 기둥을 머리만큼 넓게 둔다
  s.box(0, 0.5, 0, e.w - 0.35, 1, 1.5, '#8d9a9c', 0.02);
  for (const x of [-1, 1]) s.box(x * (e.w / 2 - 0.42), 0.5, 0.78, 0.14, 1, 0.08, '#5d6d70', 0.01);
  const S = mesh(s, MAT.metal),
    h = B();
  h.box(0, 0.4, 0, e.w - 0.1, 0.8, 2, '#5d6d70', 0.08).box(0, 0.06, 0, e.w - 0.3, 0.12, 1.8, '#d8cdb8', 0.03);
  const H = grp(mesh(h, MAT.metal), dcl('stripes', e.w - 0.3, 0.34, 0, 0.48, 1.02)),
    // 다치는 곳은 여기뿐이다
    teeth = B();
  for (let i = 0; i < 5; i++) teeth.box((i - 2) * ((e.w - 0.4) / 5), 0, 0, 0.2, 0.16, 1.7, '#ff4a36', 0.02);
  H.add(mesh(teeth));
  g.add(S, H);
  return () => {
    at(e.w / 2, 0);
    const q = pressBox(e, sim.t);
    H.position.y = q.y - e.y;
    S.position.y = H.position.y + 0.7;
    S.scale.y = Math.max(0.1, e.h - S.position.y);
  };
};

export const moverView: View<Of<'mover'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.box(e.w / 2, 0.25, 0, e.w, 0.5, 2.1, '#e6d6b2', 0.08).box(e.w / 2, 0.44, 0, e.w - 0.1, 0.1, 2, P.lip, 0.03);
  g.add(mesh(b), dcl('arrow', e.w - 0.6, 0.32, e.w / 2, 0.2, 1.06));
  const w = [0.45, e.w - 0.45].map(x => {
    const q = deckReel(0.24);
    q.position.set(x, 0.02, 1.12);
    g.add(q);
    return q;
  });
  return () => {
    at(0);
    w.forEach(q => (q.rotation.z = -(e.x + e.y) * 3));
  };
};

export const fallView: View<Of<'fall'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.box(e.w / 2, 0.25, 0, e.w - 0.06, 0.48, 1.8, '#a98f68', 0.08);
  for (let i = 0; i < 3; i++) b.box(0.4 + i * 0.6, 0.49, (i - 1) * 0.4, 0.5, 0.03, 0.05, '#3a2620', 0);
  g.add(mesh(b));
  const l = new THREE.Mesh(new THREE.BoxGeometry(e.w * 0.6, 0.1, 0.04), new THREE.MeshBasicMaterial());
  l.position.set(e.w / 2, 0.22, 0.93);
  g.add(l);
  return t => {
    at(0);
    g.visible = e.y > e.y0 - 14;
    if (e.state === 1) g.position.x += Math.sin(t * 70) * 0.05;
    l.material.color.set(e.state === 1 ? (Math.sin(t * 40) > 0 ? '#ff3a24' : '#3a0a04') : '#ffb23c');
  };
};
