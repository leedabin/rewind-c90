/** 소포와 금 간 벽 */
import type { Of } from '../../things/index.ts';
import * as THREE from 'three';
import { PARCELS } from '../../story/parcels.ts';
import type { View } from '../entity.ts';
import { mesh, rng } from '../kit.ts';
import { B, addMat, glowSprite, grp } from '../parts.ts';

/** 갈색 종이로 싸고 테이프로 묶은 상자. 꼬리표가 흔들린다 */
export const parcelView: View<Of<'parcel'>> = ({ e, g, got }) => {
  const c = PARCELS[e.n].col,
    b = B();
  b.box(0, 0, 0, 0.72, 0.54, 0.54, '#c49a64', 0.05)
    .box(0, 0, 0, 0.13, 0.57, 0.57, '#7a3a1c', 0.02)
    .box(0, 0, 0, 0.75, 0.12, 0.57, '#7a3a1c', 0.02)
    .box(0.18, 0.13, 0.275, 0.24, 0.16, 0.02, '#fff4da', 0.01)
    .box(-0.21, -0.14, 0.275, 0.14, 0.14, 0.02, c, 0.03);
  const t1 = B();
  t1.box(0, -0.16, 0, 0.17, 0.26, 0.02, '#fff4da', 0.02).cyl(0, -0.06, 0.012, 0.025, 0.02, 'z', '#7a3a1c', 8);
  const tag = grp(mesh(t1)),
    m = grp(mesh(b), tag),
    s = glowSprite(c, 2.3, 0.55);
  tag.position.set(0.3, 0.3, 0.3);
  g.add(m, s);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.62 + Math.sin(t * 2.2) * 0.08, 0);
    m.rotation.y = Math.sin(t * 0.9) * 0.5;
    tag.rotation.z = Math.sin(t * 3) * 0.3;
  };
};

/** 금 간 벽: 벽돌 틈으로 안쪽 빛이 샌다. 폭발로만 무너진다 */
export const rubbleView: View<Of<'rubble'>> = ({ e, g, got, P }) => {
  const r = rng(Math.floor(e.x * 7 + e.y * 13)),
    b = B(),
    nx = Math.max(1, Math.round(e.w / 0.62)),
    ny = Math.max(1, Math.round(e.h / 0.5)),
    w = e.w / nx,
    h = e.h / ny,
    hex = [P.wall, P.wall2, P.lip2];
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++)
      b.box(
        (i + 0.5) * w + (r() - 0.5) * 0.08,
        (j + 0.5) * h + (r() - 0.5) * 0.05,
        0.1 + r() * 0.25,
        w - 0.09,
        h - 0.08,
        2.5,
        hex[(r() * 3) | 0],
        0.06,
      );
  const m = mesh(b),
    light = new THREE.Mesh(new THREE.PlaneGeometry(e.w * 0.94, e.h * 0.94), addMat(P.acc, 0.8));
  light.position.set(e.w / 2, e.h / 2, 1.18);
  g.add(light, m);
  return t => {
    g.visible = !got();
    g.position.set(e.x, e.y, 0);
    light.material.opacity = 0.55 + Math.sin(t * 2.6) * 0.3;
  };
};
