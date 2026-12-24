import * as THREE from 'three';
import { addMat } from '../view/parts.ts';
import type { LookCtx, LookFrame, RiffCtx } from '../view/songlook.ts';
import { cancel } from './cancel.ts';

/** 몸을 감싼 얇은 막. 충전되면 또렷하고, 차는 동안에는 작게 자라난다 */
export const look = ({ g, world, col }: LookCtx) => {
  const film = new THREE.Mesh(new THREE.SphereGeometry(1.02, 24, 16), addMat(col, 0.16)),
    dome = new THREE.Mesh(new THREE.SphereGeometry(2.3, 32, 20), addMat('#7ff0e6', 0.2));
  film.position.y = 0.68;
  g.add(film);
  world.add(dome);
  return ({ sim, x, y, t, on, drop }: LookFrame) => {
    const k = sim.shield ? 1 : sim.shieldT / cancel.give!.guard!;
    film.visible = on;
    film.scale.setScalar(sim.shield ? 1 + Math.sin(t * 3) * 0.015 : 0.4 + k * 0.4);
    film.material.opacity = sim.shield ? 0.2 : 0.05 + k * 0.05;
    dome.visible = !!drop;
    if (!drop) return;
    dome.position.set(x, y + 0.7, 0);
    dome.scale.setScalar(Math.min(1, drop.t * 7) * (1 + Math.sin(t * 9) * 0.02));
  };
};
export const riff = ({ t, st, sec, steps, up, o, inst }: RiffCtx) => {
  if (st === 0) for (const m of up) inst.tuned.deep(t, m + 12, steps * sec, 0.03, o);
};
