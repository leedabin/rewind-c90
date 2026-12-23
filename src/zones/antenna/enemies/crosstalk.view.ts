import type { View } from '../../../view/entity.ts';
import { Builder, MAT, mesh } from '../../../view/kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../../../view/parts.ts';
import * as THREE from 'three';

export const crosstalkView: View = ({ e, g, sim }) => {
  // 신호 한 줄로 이어진 위성 둘
  const mk = c => {
    const m = B();
    m.box(0, 0, 0, 0.52, 0.52, 0.5, '#efece6', 0.1)
      .box(-0.62, 0, 0, 0.6, 0.42, 0.05, '#2b2f7a', 0.01)
      .box(0.62, 0, 0, 0.6, 0.42, 0.05, '#2b2f7a', 0.01)
      .box(0, 0, 0.26, 0.36, 0.3, 0.03, '#15122a', 0.03);
    const ey = B();
    ey.ball(0, 0, 0.29, 0.1, 0.1, 0.05, c, 10);
    return grp(mesh(m), mesh(ey, MAT.glow, false), glowSprite(c, 1.6, 0.5));
  };
  const a = mk('#ff6adf'),
    b = mk('#7fe6ff'),
    N = 24,
    bg = new THREE.BufferGeometry(),
    pos = new Float32Array(N * 6),
    ix = [];
  for (let i = 0; i < N - 1; i++) {
    const q = i * 2;
    ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
  }
  bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  bg.setIndex(ix);
  const ln = new THREE.Mesh(
    bg,
    new THREE.MeshBasicMaterial({
      color: '#c9a8ff',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ln.frustumCulled = false;
  g.add(a, b, ln);
  return t => {
    g.visible = !e.dead;
    const c = { x: e.x0 + 0.4, y: e.y0 + 0.4 };
    g.position.set(c.x, c.y, 0);
    const s = e.sat || [
        { x: c.x - 1, y: c.y },
        { x: c.x + 1, y: c.y },
      ],
      p = s.map(q => [q.x - c.x, q.y - c.y]);
    a.position.set(p[0][0], p[0][1], 0);
    b.position.set(p[1][0], p[1][1], 0);
    a.rotation.z = b.rotation.z = Math.sin(t) * 0.3;
    const dx = p[1][0] - p[0][0],
      dy = p[1][1] - p[0][1],
      d = Math.hypot(dx, dy) || 1,
      nx = -dy / d,
      ny = dx / d;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1),
        w = Math.sin(u * 26 - t * 22) * 0.16 * Math.sin(u * Math.PI),
        x = p[0][0] + dx * u + nx * w,
        y = p[0][1] + dy * u + ny * w,
        h = 0.055;
      pos.set([x + nx * h, y + ny * h, 0.05, x - nx * h, y - ny * h, 0.05], i * 6);
    }
    bg.attributes.position.needsUpdate = true;
  };
};
