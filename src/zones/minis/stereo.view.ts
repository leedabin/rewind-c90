import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { mesh } from '../../view/kit.ts';
import { B, addMat, glowSprite, grp, textTex } from '../../view/parts.ts';
import { jolt } from '../../view/miniparts.ts';
import { LANES } from './stereo.ts';

/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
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
