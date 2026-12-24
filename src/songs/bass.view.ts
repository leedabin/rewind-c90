import * as THREE from 'three';
import { mesh } from '../view/kit.ts';
import { B } from '../view/parts.ts';
import type { LookCtx, LookFrame, RiffCtx } from '../view/songlook.ts';

/** 어깨 스피커 */
export const look = ({ body }: LookCtx) => {
  const all = new THREE.Group(),
    cones = [-1, 1].map(s => {
      const m = B();
      m.box(s * 0.5, 0.95, 0, 0.3, 0.32, 0.34, '#c9502a', 0.05).box(s * 0.5, 0.95, 0.17, 0.24, 0.26, 0.02, '#2a1a17', 0.02);
      const c = B();
      c.cyl(0, 0, 0, 0.1, 0.05, 'z', '#efe0c0', 16, 0.04);
      const cone = mesh(c);
      cone.position.set(s * 0.5, 0.95, 0.2);
      all.add(mesh(m), cone);
      return cone;
    });
  body.add(all);
  return ({ sim, t, on }: LookFrame) => {
    all.visible = on;
    const beat = Math.max(0, Math.sin(t * 11));
    for (const c of cones) c.scale.setScalar(1 + beat * 0.35 + sim.flow * 0.004);
  };
};
export const riff = ({ t, st, sec, c, o, inst }: RiffCtx) => {
  if (st % 4 !== 3) inst.bass.grind(t, c[0], sec * 1.5, 0.12, o);
};
