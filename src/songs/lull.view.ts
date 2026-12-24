import * as THREE from 'three';
import { MAT, mesh } from '../view/kit.ts';
import { B } from '../view/parts.ts';
import type { LookCtx, LookFrame, RiffCtx } from '../view/songlook.ts';

/** 떠다니는 음표 */
export const look = ({ g, col }: LookCtx) => {
  const all = new THREE.Group(),
    notes = [0, 1, 2].map(() => {
      const n = B();
      n.ball(0, 0, 0, 0.075, 0.055, 0.05, col, 8)
        .box(0.06, 0.14, 0, 0.025, 0.28, 0.025, col, 0)
        .box(0.11, 0.25, 0, 0.1, 0.05, 0.025, col, 0);
      const m = mesh(n, MAT.glow, false);
      all.add(m);
      return m;
    });
  g.add(all);
  return ({ t, on }: LookFrame) => {
    all.visible = on;
    notes.forEach((n, i) => {
      const a = t * 1.1 + i * 2.09;
      n.position.set(Math.cos(a) * 0.85, 1.35 + Math.sin(t * 2 + i) * 0.12, Math.sin(a) * 0.5);
    });
  };
};
export const riff = ({ t, st, si, sec, beat, cn, o, inst }: RiffCtx) => {
  if (st % beat === 0) inst.tuned.musicbox(t, cn(si >> 2) + 12, sec * 4, 0.08, o);
};
