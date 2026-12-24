import * as THREE from 'three';
import { mesh } from '../view/kit.ts';
import { B, addMat } from '../view/parts.ts';
import type { LookCtx, LookFrame, RiffCtx } from '../view/songlook.ts';

/** 말굽자석 뿔. 터뜨리면 고리가 안쪽으로 빨려 든다 */
export const look = ({ head, world, col }: LookCtx) => {
  const b = B();
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    b.box(Math.cos(a) * 0.27, 0.42 - Math.sin(a) * 0.12, 0, 0.11, 0.11, 0.13, col, 0.02);
  }
  for (const s of [-1, 1]) b.box(s * 0.27, 0.53, 0, 0.11, 0.14, 0.13, col, 0.02).box(s * 0.27, 0.65, 0, 0.12, 0.1, 0.14, '#efe6d6', 0.02);
  const horn = mesh(b),
    rings = [0, 1, 2, 3].map(() => new THREE.Mesh(new THREE.RingGeometry(0.95, 1, 60), addMat(col, 0.4)));
  head.add(horn);
  world.add(...rings);
  return ({ x, y, t, on, drop }: LookFrame) => {
    horn.visible = on;
    rings.forEach((r, i) => {
      r.visible = !!drop;
      if (!drop) return;
      const u = 1 - ((t * 1.6 + i / 4) % 1);
      r.position.set(x, y + 0.6, 0.2);
      r.scale.setScalar(0.5 + u * 10.5);
      r.material.opacity = (1 - u) * 0.7;
    });
  };
};
export const riff = ({ t, st, si, sec, cn, o, inst }: RiffCtx) => {
  if (st % 3 === 0) inst.tuned.glass(t, cn((si / 3) | 0) + 12, sec, 0.06, o);
};
