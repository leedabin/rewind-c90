import type { View } from '../../view/entity.ts';
import * as THREE from 'three';
import { canvas, mesh, tex } from '../../view/kit.ts';
import { B, glowSprite, grp } from '../../view/parts.ts';
import { jolt, pool, column } from '../../view/miniparts.ts';

/** 분류기의 무늬 셋. 색과 모양이 함께 다르다 */
const MARKS = ['#ff5a3c', '#3fd6ff', '#ffd04a'].map((col, i) =>
  tex(
    canvas(96, 96, g => {
      g.fillStyle = '#fff4da';
      g.fillRect(0, 0, 96, 96);
      g.fillStyle = col;
      g.strokeStyle = '#2a1a17';
      g.lineWidth = 6;
      g.beginPath();
      if (i === 0) g.arc(48, 48, 30, 0, 7);
      else if (i === 1) g.rect(20, 20, 56, 56);
      else {
        g.moveTo(48, 14);
        g.lineTo(82, 78);
        g.lineTo(14, 78);
        g.closePath();
      }
      g.fill();
      g.stroke();
    }),
  ),
);
const plate = (w: number, h: number) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: MARKS[0] }));
/** 몸이 여럿이라 그룹은 원점에 두고 세계 좌표로 그린다 */
export const view: View = ({ e, g }) => {
  const b = B();
  b.box(0, 1.35, 0, 2.6, 2.5, 1.7, '#d9a23a', 0.16)
    .box(0, 2.75, 0, 1.7, 0.5, 1.2, '#3a2620', 0.08)
    .box(0, 0.12, 0, 2.9, 0.24, 1.9, '#3a2620', 0.06);
  for (const s of [-1, 1]) b.cyl(s * 1.1, 0.95, 0.9, 0.3, 0.12, 'z', '#8d8073', 18).box(s * 1.36, 1.6, 0, 0.12, 1.4, 1, '#c9502a', 0.04);
  const body = grp(mesh(b)),
    m = B(),
    lid = B();
  m.box(0, 0, 0, 1.5, 1.05, 0.1, '#140c08', 0.05);
  const mouth = grp(mesh(m));
  mouth.position.set(0, 0.95, 0.86);
  lid.box(0, -0.5, 0, 1.62, 1.1, 0.12, '#c9502a', 0.05).box(0, -0.86, 0.08, 0.9, 0.1, 0.06, '#efe3c6', 0.02);
  const flap = grp(mesh(lid));
  flap.position.set(0, 1.5, 0.95);
  const face = plate(0.9, 0.9),
    glow = glowSprite('#fff', 3, 0.5),
    heart = glowSprite('#6dffb0', 3.4, 0);
  face.position.set(0, 2.2, 0.9);
  glow.position.set(0, 2.2, 1.1);
  heart.position.set(0, 0.95, 1.3);
  body.add(mouth, flap, face, glow, heart);
  g.add(body);
  const boxes = pool(g, 6, () => {
      const q = B();
      q.box(0, 0.5, 0, 1, 1, 0.95, '#c49a64', 0.05).box(0, 0.5, 0, 0.16, 1.03, 0.98, '#7a3a1c', 0.02);
      const f = plate(0.66, 0.66),
        r = grp(mesh(q), f);
      f.position.set(0, 0.5, 0.5);
      r.userData = { f };
      return r;
    }),
    pads = pool(g, 5, () => {
      const q = B();
      q.box(0, 0.35, 0, 2.3, 0.7, 1.5, '#8d8073', 0.08)
        .cyl(0, 3, 0, 0.3, 5, 'y', '#5a4a40', 14)
        .box(0, 0.02, 0, 2.1, 0.08, 1.3, '#c9502a', 0.02);
      return mesh(q) as THREE.Object3D;
    }),
    shade = pool(g, 5, () => column('#ff5a3c', 0.22, 2.4, 6));
  const COL = ['#ff5a3c', '#3fd6ff', '#ffd04a'];
  return t => {
    g.visible = !e.dead;
    const F = e.room.y + (e.f ?? 3);
    body.position.set(e.x + jolt(e), e.y + (e.mode === 'load' ? Math.abs(Math.sin(t * 16)) * 0.06 : 0), 0);
    body.rotation.y = -e.side * 0.35;
    (face.material as THREE.MeshBasicMaterial).map = MARKS[e.c];
    face.visible = e.mode === 'load' || Math.sin(t * 3) > -0.6;
    glow.material.color.set(COL[e.c]);
    glow.material.opacity = e.mode === 'load' ? 0.5 + Math.sin(t * 8) * 0.15 : 0.12;
    flap.rotation.x = -(e.open ?? 0) * 2;
    heart.material.opacity = (e.open ?? 0) * 0.85;
    boxes.forEach((m, i) => {
      const q = e.box?.[i];
      m.visible = !!q;
      if (!q) return;
      m.position.set(q.x, F + (q.back ? 0.4 : 0), 0.1);
      m.rotation.z = q.back ? -t * 14 * e.side : 0;
      (m.userData.f.material as THREE.MeshBasicMaterial).map = MARKS[q.c];
    });
    pads.forEach((m, i) => {
      const q = e.pads?.[i],
        k = q ? (q.t < 0.45 ? 0 : q.t < 0.55 ? (q.t - 0.45) * 10 : q.t < 0.72 ? 1 : Math.max(0, 1 - (q.t - 0.72) * 5)) : 0;
      m.visible = !!q;
      shade[i].visible = !!q && q.t < 0.55;
      if (!q) return;
      m.position.set(q.x, F + (1 - k) * 8.5, 0);
      shade[i].position.set(q.x, F + 3, 0.3);
    });
  };
};
