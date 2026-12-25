import type { Shot } from '../../../engine/types.ts';
import { crestPool } from '../../../view/crest.ts';
import type { View } from '../../../view/entity.ts';
import { MAT, mesh } from '../../../view/kit.ts';
import { B, glowSprite, grp } from '../../../view/parts.ts';
import { HOWL_W } from './howl.ts';

/** 마이크 줄에 매인 채 떠 있는 스피커. 입을 벌려 소리친다 */
export const view: View = ({ e, g, sim }) => {
  const box = B(),
    cone = B(),
    mic = B();
  box.box(-0.2, 0, 0, 0.8, 1.15, 0.9, '#2b2e3a', 0.14).box(-0.2, 0.62, 0, 0.5, 0.1, 0.5, '#c3cfee', 0.03);
  cone
    .cyl(0.26, 0, 0, 0.3, 0.3, 'x', '#c3cfee', 26, 0.52)
    .cyl(0.42, 0, 0, 0.44, 0.02, 'x', '#101219', 26)
    .ball(0.4, 0, 0, 0.1, 0.16, 0.16, '#ff6a5a', 14);
  mic.cyl(0.95, -0.55, 0.2, 0.1, 0.34, 'x', '#6d7690', 14).ball(1.14, -0.55, 0.2, 0.15, 0.15, 0.15, '#aab2c8', 14);
  mic.box(0.35, -0.6, 0.2, 1.3, 0.08, 0.08, '#454a5a', 0.02);
  const mouth = mesh(cone, MAT.metal),
    body = grp(mesh(box), mouth, mesh(mic)),
    glow = glowSprite('#ff6a5a', 2.4, 0.2);
  glow.position.set(0.5, 0, 0.6);
  body.add(glow);
  g.add(body);
  const draw = crestPool(g, 3, HOWL_W, '#ff9a8a');
  return t => {
    const out = ((e.out ?? []) as Shot[]).filter(s => sim.shots.includes(s)).map(s => s.crest!);
    g.visible = !e.dead || out.length > 0;
    body.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y + e.h / 2, 0);
    const k = e.st === 1 ? Math.min(1, e.t / 0.6) : 0;
    body.rotation.y = e.dir < 0 ? Math.PI - 0.5 : 0.5;
    body.rotation.z = Math.sin(t * 2.2 + e.x0) * 0.08;
    mouth.scale.set(1 + k * 0.5, 1 + k * 0.35 + (k ? Math.sin(t * 70) * 0.06 : 0), 1 + k * 0.35);
    glow.material.opacity = 0.2 + k * 0.7;
    draw(out, sim.still > 0, t, g.position.x, g.position.y);
  };
};
