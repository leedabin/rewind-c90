import type { Of } from '../../things/index.ts';
import * as THREE from 'three';
import { ABILITIES } from '../../abilities/index.ts';
import { SONGS } from '../../items/songs.ts';
import { laserOn, laserWarn, pressBox } from '../../engine/physics.ts';
import { G } from '../glyph.ts';
import type { View } from '../entity.ts';
import { MAT, canvas, mesh, tex } from '../kit.ts';
import { B, addMat, cm, dcl, deckReel, glowSprite, grp, laserTex, signTex, textTex } from '../parts.ts';

export const crateView: View<Of<'crate'>> = ({ e, g, sim, P, at, got }) => {
  const m = cm('crate', () => {
    const b = B();
    b.box(0, 0.5, 0, 0.98, 0.98, 0.98, '#d9c49b', 0.06);
    return grp(mesh(b), dcl('crate', 0.9, 0.9, 0, 0.5, 0.497));
  });
  g.add(m);
  return t => {
    g.visible = !got();
    at();
  };
};

export const tntView: View<Of<'tnt'>> = ({ e, g, sim, P, at, got }) => {
  const m = cm('tnt', () => {
    const b = B();
    b.box(0, 0.48, 0, 0.94, 0.92, 0.94, '#b32c22', 0.1).box(0, 0.97, 0, 0.4, 0.1, 0.4, '#8d8073', 0.03);
    return grp(mesh(b), dcl('tnt', 0.8, 0.8, 0, 0.48, 0.475));
  });
  g.add(m);
  const n = [1, 2, 3].map(k => {
      const s = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 0.95),
        new THREE.MeshBasicMaterial({ map: textTex([String(k)], '#ff5a3c', '#1c0503') }),
      );
      s.position.set(0, 0.48, 0.5);
      s.visible = false;
      g.add(s);
      return s;
    }),
    l = glowSprite('#ff4a2a', 3, 0);
  l.position.set(0, 0.5, 0.7);
  g.add(l);
  return t => {
    g.visible = !e.dead;
    at();
    m.position.y = 0.48;
    m.children.forEach((q: THREE.Object3D) => (q.position.y = -0.48));
    m.rotation.z = Math.abs(e.kv || 0) > 0.4 ? -(e.x - e.x0) * 1.4 : m.rotation.z * 0.8;
    n.forEach(s => (s.visible = false));
    const f = Math.ceil(e.fuse);
    n.forEach((s, i) => (s.visible = e.fuse > 0 && i + 1 === f));
    const k = e.fuse > 0 ? 1 + 0.1 * Math.max(0, Math.sin(e.fuse * 14)) : 1;
    g.scale.set(k, k, k);
    l.material.opacity = e.fuse > 0 ? 0.5 + 0.5 * Math.sin(e.fuse * 14) : 0;
  };
};

export const bounceView: View = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.box(0, 0.42, 0, 1, 0.84, 1, '#2f6a67', 0.08);
  const top = B();
  top
    .cyl(0, 0.88, 0, 0.46, 0.12, 'y', '#123232', 20)
    .cyl(0, 0.95, 0, 0.4, 0.08, 'y', '#3fe0cf', 20, 0.2)
    .ball(0, 0.97, 0, 0.16, 0.1, 0.16, '#ffb23c', 10);
  const T = mesh(top);
  g.add(mesh(b), dcl('speaker', 0.84, 0.72, 0, 0.42, 0.505), T);
  if (e.type === 'bouncepad') {
    const c = B();
    c.cyl(0, -1.5, 0, 0.1, 3, 'y', '#8d8073', 8);
    g.add(mesh(c));
  }
  return t => {
    at();
    const q = Math.max(0, e.sq || 0);
    T.position.y = Math.sin(q * 9) * 0.22 * q + Math.sin(t * 6) * 0.015;
    g.scale.y = 1 - q * 0.16;
  };
};
