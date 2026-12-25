import * as THREE from 'three';
import { T } from '../../../engine/constants.ts';
import type { View } from '../../../view/entity.ts';
import { MAT, mesh } from '../../../view/kit.ts';
import { B, glowSprite, grp } from '../../../view/parts.ts';

/** 털 방풍망을 쓴 붐 마이크. 천장 레일의 줄에 매달려 있고, 배에 달린 등이 바늘 노릇을 한다 */
export const view: View = ({ e, g, sim }) => {
  // 줄은 위로 처음 만나는 천장까지
  let roof = Math.ceil(e.y0 + 1.2);
  while (roof < e.room.y + e.room.H && sim.W.at(e.x0 + 0.5, roof) !== T.SOLID) roof++;
  const fur = B(),
    rig = B(),
    cord = B(),
    cart = B();
  fur.ball(0, 0.5, 0, 0.5, 0.56, 0.5, '#8b91a3', 22);
  for (let i = 0; i < 46; i++) {
    const a = i * 2.4,
      u = 1 - (i / 45) * 2,
      r = Math.sqrt(1 - u * u);
    fur.ball(Math.cos(a) * r * 0.5, 0.5 + u * 0.56, Math.sin(a) * r * 0.5, 0.13, 0.17, 0.13, i % 3 ? '#a7adbd' : '#747a8d', 7);
  }
  rig
    .cyl(0, 1.06, 0, 0.2, 0.26, 'y', '#22252f', 18)
    .ring(0, 0.52, 0, 0.6, 0.05, 'y', '#22252f', 28, 6)
    .box(0, 0.5, 0.56, 0.36, 0.2, 0.08, '#14161e', 0.03);
  cord.cyl(0, 0.5, 0, 0.035, 1, 'y', '#1b1d26', 6);
  cart
    .box(0, 0, 0, 0.9, 0.22, 0.5, '#3a3f50', 0.05)
    .cyl(-0.28, 0.16, 0, 0.12, 0.14, 'z', '#c3cfee', 14)
    .cyl(0.28, 0.16, 0, 0.12, 0.14, 'z', '#c3cfee', 14);
  const body = grp(mesh(fur), mesh(rig, MAT.metal)),
    c = mesh(cord),
    top = mesh(cart),
    leds = [-0.1, 0, 0.1].map(x => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.03), new THREE.MeshBasicMaterial({ color: '#333' }));
      m.position.set(x, 0.5, 0.62);
      body.add(m);
      return m.material;
    }),
    glow = glowSprite('#ff5a4a', 2.6, 0);
  glow.position.set(0, 0.5, 0.7);
  body.add(glow);
  g.add(body, c, top);
  return t => {
    g.visible = !e.dead;
    const L = e.loud ?? 0,
      up = roof - 0.1 - e.y;
    g.position.set(e.x + e.w / 2, e.y, 0);
    c.position.y = 1.15;
    c.scale.y = up - 1.15;
    top.position.y = up;
    body.rotation.z = e.st === 1 ? Math.sin(t * 60) * 0.07 : e.st === 0 ? Math.sin(t * 1.7 + e.x0) * 0.06 : 0;
    body.scale.y = e.st === 3 ? 0.78 + Math.min(0.22, e.t * 1.2) : e.st === 2 ? 1.12 : 1;
    const hot = e.st === 1 || e.st === 2;
    leds.forEach((m, i) => m.color.set(hot || L > (i + 0.5) / 3 ? ['#6dffb0', '#ffb23c', '#ff4a36'][hot ? 2 : i] : '#2a2d38'));
    glow.material.opacity = hot ? 0.8 : e.st === 3 ? 0 : L * 0.35;
  };
};
