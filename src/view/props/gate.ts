/** 능력 문. 열쇠가 되는 능력의 색으로 빛나고, 능력을 얻으면 사라진다. */
import type { Of } from '../../things/index.ts';
import * as THREE from 'three';
import { ABILITIES } from '../../abilities/index.ts';
import type { AbilityId, PowerId } from '../../engine/types.ts';
import { POWER } from '../../world/map.ts';
import type { View } from '../entity.ts';
import { canvas, mesh, tex } from '../kit.ts';
import { B, addMat, glowSprite, grp } from '../parts.ts';

/** 전원 격벽: 두꺼운 셔터와, 올려야 할 차단기 수만큼의 등. 전기가 다 들어오면 말려 올라간다 */
const powerView: View = ({ e, g, sim }) => {
  const on = POWER[e.need as PowerId].on,
    flat = e.w > e.h,
    b = B();
  if (flat) {
    b.box(e.w / 2, e.h / 2, 0, e.w, 0.5, 2.6, '#55483f', 0.04);
    for (let i = 0; i < 5; i++) b.box(0.4 + i * 0.8, e.h / 2 + 0.05, 0, 0.4, 0.52, 2.62, i % 2 ? '#2a1a17' : '#e7ab3c', 0.02);
  } else {
    for (let i = 0; i < 6; i++) b.box(e.w / 2, 0.36 + i * 0.66, 0, 0.6, 0.6, 2.6, i % 2 ? '#6a5a4e' : '#55483f', 0.05);
    b.box(e.w / 2, 0.36, 0, 0.64, 0.3, 2.64, '#e7ab3c', 0.03);
  }
  const plate = grp(mesh(b)),
    f = B();
  if (!flat) f.box(e.w / 2, e.h + 0.45, 0.2, 1.5, 0.8, 2.6, '#2a1a17', 0.06);
  const lamps = on.map((r, i) => {
    const mat = new THREE.MeshBasicMaterial({ color: '#5a1a12' }),
      m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), mat),
      w = glowSprite('#ff5a3c', 1.8, 0.4);
    m.position.set(e.w / 2 + (i - (on.length - 1) / 2) * 0.6, flat ? e.h / 2 + 0.3 : e.h + 0.45, 1.52);
    w.position.copy(m.position);
    g.add(m, w);
    return { mat, w, id: 'breaker:' + r };
  });
  g.add(plate);
  if (!flat) g.add(mesh(f));
  let k = sim.passes(e.need) ? 1 : 0;
  return (t, dt) => {
    g.position.set(e.x, e.y, 0);
    const open = sim.passes(e.need);
    k += ((open ? 1 : 0) - k) * Math.min(1, dt * 2.4);
    plate.visible = k < 0.98;
    if (flat) plate.scale.x = Math.max(0.01, 1 - k);
    else ((plate.scale.y = Math.max(0.01, 1 - k)), (plate.position.y = e.h * k));
    for (const q of lamps) {
      const lit = open || sim.got(q.id);
      q.mat.color.set(lit ? '#6dffb0' : Math.sin(t * 3) > 0.4 ? '#ff5a3c' : '#5a1a12');
      q.w.material.color.set(lit ? '#6dffb0' : '#ff5a3c');
      q.w.material.opacity = lit ? 0.6 : Math.sin(t * 3) > 0.4 ? 0.4 : 0;
    }
  };
};
/** 차단기: 휘둘러 올리는 큰 손잡이 */
export const breakerView: View<Of<'breaker'>> = ({ e, g, got }) => {
  const b = B();
  b.box(0.5, 1, -0.35, 1.3, 1.9, 0.4, '#3a2620', 0.08)
    .box(0.5, 1, -0.12, 1.05, 1.6, 0.08, '#8d8073', 0.05)
    .box(0.5, 1.55, -0.06, 0.8, 0.24, 0.04, '#e7ab3c', 0.02)
    .cyl(0.5, 0.85, 0, 0.2, 0.3, 'z', '#2a1a17', 18);
  const arm = B();
  arm.box(0, 0.4, 0, 0.14, 0.8, 0.12, '#cfc4b0', 0.03).cyl(0, 0.85, 0, 0.13, 0.5, 'x', '#e2352a', 14);
  const lever = grp(mesh(arm)),
    mat = new THREE.MeshBasicMaterial({ color: '#ff5a3c' }),
    lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), mat),
    glow = glowSprite('#ff5a3c', 2.6, 0.6);
  lever.position.set(0.5, 0.85, 0.16);
  lamp.position.set(0.5, 2.15, -0.2);
  glow.position.set(0.5, 2.15, 0.1);
  g.add(mesh(b), lever, lamp, glow);
  let k = got() ? 1 : 0;
  return (t, dt) => {
    g.position.set(e.x, e.y, 0);
    k += ((got() ? 1 : 0) - k) * Math.min(1, dt * 9);
    lever.rotation.z = 2.5 - k * 2.5;
    mat.color.set(got() ? '#6dffb0' : '#ff5a3c');
    glow.material.color.copy(mat.color);
    glow.material.opacity = got() ? 0.6 : 0.35 + Math.sin(t * 5) * 0.25;
  };
};

export const gateView: View<Of<'gate'>> = c => {
  if (c.e.need in POWER) return powerView(c);
  const { e, g, sim } = c;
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
