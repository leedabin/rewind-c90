import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../view/parts.ts';
import { lampMat, jolt } from '../../view/miniparts.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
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
