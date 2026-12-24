import { MAT, mesh } from '../view/kit.ts';
import { B, glowSprite, grp } from '../view/parts.ts';
import type { LookCtx, LookFrame, RiffCtx } from '../view/songlook.ts';

/** 발뒤꿈치 모터 */
export const look = ({ legs }: LookCtx) => {
  const heels = legs.map(l => {
    const m = B();
    m.cyl(0, -0.2, -0.18, 0.1, 0.16, 'x', '#e7ab3c', 14)
      .cyl(0, -0.2, -0.18, 0.05, 0.2, 'x', '#2a1a17', 10)
      .box(0, -0.06, -0.17, 0.1, 0.14, 0.05, '#e7ab3c', 0.01);
    const fire = glowSprite('#ffcf5a', 0.8, 0.8);
    fire.position.set(0, -0.2, -0.26);
    const all = grp(mesh(m, MAT.metal), fire);
    l.add(all);
    return { all, fire };
  });
  return ({ p, on, drop }: LookFrame) => {
    const run = Math.min(1, Math.abs(p.vx) / 8);
    for (const { all, fire } of heels) {
      all.visible = on;
      fire.scale.setScalar(0.5 + run * 0.6 + (drop ? 1.6 : 0));
      fire.material.opacity = 0.3 + run * 0.6;
    }
  };
};
export const riff = ({ t, st, si, sec, cn, o, inst }: RiffCtx) => {
  inst.drums.hat(t, 0.06, o, false);
  if (st % 4 === 2) inst.tuned.chip(t, cn(si >> 2) + 24, sec, 0.03, o);
};
