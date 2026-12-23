/** 능력 문. 열쇠가 되는 능력의 색으로 빛나고, 능력을 얻으면 사라진다. */
import * as THREE from 'three';
import { ABILITIES } from '../../abilities/index.ts';
import type { AbilityId } from '../../engine/types.ts';
import type { View } from '../entity.ts';
import { canvas, mesh, tex } from '../kit.ts';
import { B, addMat } from '../parts.ts';

export const gateView: View = ({ e, g, sim }) => {
  const a = e.need === 'null' ? null : ABILITIES[e.need as AbilityId],
    col = a?.col ?? '#ffffff',
    name = a?.keyName ?? 'SIDE B';
  const flat = e.w > e.h,
    frame = B();
  if (flat) for (const x of [0.12, e.w - 0.12]) frame.box(x, e.h / 2, 0, 0.24, e.h, 2.8, '#2a1a17', 0.04);
  else for (const y of [0.12, e.h - 0.12]) frame.box(e.w / 2, y, 0, e.w, 0.24, 2.8, '#2a1a17', 0.04);
  const field = new THREE.Mesh(new THREE.BoxGeometry(flat ? e.w - 0.4 : 0.22, flat ? 0.22 : e.h - 0.4, 2.5), addMat(col, 0.5));
  field.position.set(e.w / 2, e.h / 2, 0);
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.45),
    new THREE.MeshBasicMaterial({
      transparent: true,
      map: tex(
        canvas(200, 60, (c: CanvasRenderingContext2D) => {
          c.fillStyle = '#140c08';
          c.fillRect(0, 0, 200, 60);
          c.fillStyle = col;
          c.font = '26px Michroma, sans-serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(name, 100, 32);
        }),
      ),
    }),
  );
  label.position.set(e.w / 2, flat ? e.h / 2 : e.h + 0.35, 1.56);
  g.add(mesh(frame), field, label);
  return t => {
    g.position.set(e.x, e.y, 0);
    g.visible = !sim.passes(e.need);
    (field.material as THREE.MeshBasicMaterial).opacity = 0.42 + Math.sin(t * 5 + e.x) * 0.12;
  };
};
