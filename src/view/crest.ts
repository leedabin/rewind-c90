/** 소리의 마루. 확성기, 하울링, 콘솔이 같은 모습으로 흘려보내야 어디서든 멈춰 볼 생각이 난다 */
import * as THREE from 'three';
import type { Ent } from '../engine/types.ts';
import { B, addMat, grp } from './parts.ts';

/** 흐를 때는 비치는 파형이고, 멈추면 윗면이 가지런한 덩어리가 된다. g의 원점이 (ox, oy)에 있다고 보고 그린다 */
export function crestPool(g: THREE.Group, count: number, cw: number, col: string) {
  const wave = B(),
    cap = B(),
    n = Math.round(cw / 0.2);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n,
      h = 0.16 + Math.sin(u * Math.PI) * (0.35 + 0.65 * Math.abs(Math.sin(i * 2.4 + 0.7)));
    wave.box((u - 0.5) * cw, -h / 2, 0, (cw / n) * 0.62, h, 1.5, '#ffffff', 0.02);
  }
  cap.box(0, -0.06, 0, cw, 0.12, 1.9, '#f4f8ff', 0.04);
  const wg = wave.geo(),
    cg = cap.geo(),
    soft: THREE.Material = addMat(col, 0.3),
    hard: THREE.Material = new THREE.MeshLambertMaterial({ color: '#bcd8ff', emissive: '#4a78c8', emissiveIntensity: 0.5 }),
    top = new THREE.MeshBasicMaterial({ color: '#e6f2ff' }),
    marks = Array.from({ length: count }, () => {
      const m = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(wg, soft),
        c = new THREE.Mesh(cg, top),
        q = grp(m, c);
      g.add(q);
      return { q, m, c };
    });
  return (list: Ent[], still: boolean, t: number, ox = 0, oy = 0) =>
    marks.forEach(({ q, m, c }, i) => {
      const s = list[i];
      q.visible = !!s && !s.dead;
      if (!s) return;
      q.position.set(s.x + s.w / 2 - ox, s.y + s.h - oy, 0);
      m.material = still ? hard : soft;
      m.scale.y = still ? 1 : 0.75 + Math.sin(t * 16 + i * 1.9) * 0.4;
      c.visible = still;
    });
}
