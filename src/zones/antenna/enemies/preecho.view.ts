import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const preechoView: View = ({ e, g, sim }) => {
  // 유령이 먼저, 실체가 나중에. 지나간 길은 잠시 남는다
  const mk = (c, o) => {
    const m = new THREE.Group(),
      add = o < 1;
    const r = B();
    r.cyl(0, 0, 0, 0.36, 0.16, 'z', '#5b2d1c', 20).ring(0, 0, 0, 0.42, 0.07, 'z', c, 20, 6).cyl(0, 0, 0.02, 0.15, 0.2, 'z', '#efece6', 12);
    const q = add ? new THREE.Mesh(r.geo(), addMat(c, o)) : mesh(r);
    const tl = B();
    for (let i = 0; i < 8; i++)
      tl.quad(
        [0.2 + i * 0.34, -0.26 + i * 0.03, 0],
        [0.2 + (i + 1) * 0.34, -0.23 + i * 0.03, 0],
        [0.2 + (i + 1) * 0.34, 0.23 - i * 0.03, 0],
        [0.2 + i * 0.34, 0.26 - i * 0.03, 0],
        i % 2 ? c : '#fff',
      );
    const T = new THREE.Mesh(
      tl.geo(),
      new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: o * 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    m.add(q, T, glowSprite(c, 2.2, o * 0.8));
    m.userData.q = q;
    return m;
  };
  const gh = mk('#8f9cff', 0.4),
    re = mk('#ff8a3c', 1),
    pl = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.07), addMat('#a78bff', 0.5));
  const st = B();
  st.cyl(0, 0, 0, 0.34, 0.1, 'z', '#4c4760', 18).ring(0, 0, 0, 0.4, 0.05, 'z', '#a78bff', 20, 6);
  const home = mesh(st);
  g.add(gh, re, pl, home);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x0, e.y0, 0);
    home.position.set(0.45, 0.45, -1);
    home.rotation.z = t * 2;
    const v = e.g;
    if (e.type && !v && e.id === 'portrait') {
      re.visible = true;
      gh.visible = true;
      gh.position.set(-1.1, -0.35, -0.4);
      re.position.set(0.4, 0.5, 0);
      pl.visible = false;
      home.visible = false;
      return;
    }
    gh.visible = !!e.ghost;
    re.visible = !!e.real;
    pl.visible = e.st === 1;
    if (!v) return;
    const a = Math.atan2(v.y1 - v.y0, v.x1 - v.x0),
      L = Math.hypot(v.x1 - v.x0, v.y1 - v.y0);
    for (const [m, q] of [
      [gh, e.ghost],
      [re, e.real],
    ])
      if (q) {
        m.position.set(q.x - e.x0, q.y - e.y0, 0.1);
        m.rotation.z = a + Math.PI;
        m.userData.q.rotation.z = t * 14;
      }
    const k = Math.min(1, e.t / 1);
    pl.scale.x = L * k;
    pl.position.set(v.x0 - e.x0 + ((v.x1 - v.x0) * k) / 2, v.y0 - e.y0 + ((v.y1 - v.y0) * k) / 2, 0);
    pl.rotation.z = a;
    pl.material.opacity = 0.18 + 0.5 * Math.max(0, e.t - 1);
  };
};
