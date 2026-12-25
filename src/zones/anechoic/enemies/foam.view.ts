import type { View } from '../../../view/entity.ts';
import { mesh } from '../../../view/kit.ts';
import { B, glowSprite, grp } from '../../../view/parts.ts';

/** 무대의 흡음 쐐기와 똑같은 삼각 스펀지. 움직일 때만 틈에서 눈이 보인다 */
export const view: View = ({ e, g }) => {
  const b = B(),
    eye = B();
  b.box(0, 0.12, 0, 1.4, 0.24, 1.7, '#59617c', 0.04);
  for (let i = 0; i < 2; i++)
    for (let k = 0; k < 2; k++) b.cyl(-0.35 + i * 0.7, 0.5, -0.4 + k * 0.8, 0.5, 0.56, 'y', (i + k) % 2 ? '#8a93b0' : '#737c98', 4, 0.06);
  for (const x of [-0.2, 0.2]) eye.ball(x, 0.2, 0.86, 0.1, 0.07, 0.05, '#eef4ff', 10);
  const body = grp(mesh(b)),
    eyes = mesh(eye),
    glow = glowSprite('#9fc0ff', 1.6, 0);
  glow.position.set(0, 0.2, 0.95);
  body.add(eyes, glow);
  g.add(body);
  return t => {
    g.visible = !e.dead;
    g.position.set(e.x + e.w / 2, e.y, 0);
    const flat = Math.min(1, Math.max(0, e.flat ?? 0) * 4),
      up = e.st > 0 && !flat;
    eyes.visible = up;
    glow.material.opacity = up ? 0.5 : 0;
    body.scale.set(1 + flat * 0.25, 1 - flat * 0.7 - (e.st === 1 ? 0.28 : 0) + (e.st === 2 ? 0.16 : 0), 1);
    body.rotation.z = e.st === 2 ? -e.vx * 0.03 : e.st === 1 ? Math.sin(t * 50) * 0.04 : 0;
  };
};
