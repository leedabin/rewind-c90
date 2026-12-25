/** 모델을 만드는 공용 부품: 릴, 발광, 글자판, 스티커 */
import * as THREE from 'three';
import { Builder, MAT, canvas, mesh, tex } from './kit.ts';
import { decal, mats } from './mats.ts';
import { G, drawLine } from './glyph.ts';

export const B = () => new Builder(),
  grp = (...a: any[]) => {
    const g = new THREE.Group();
    a.forEach(x => g.add(x));
    return g;
  };
export const dcl = (n, w, h, x = 0, y = 0, z = 0) => {
  const b = B(),
    [u0, v0, u1, v1] = decal.uv(n);
  b.quad([x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z], '#fff', [
    u0,
    v0,
    u1,
    v1,
  ]);
  const m = mesh(b, mats.decal);
  m.castShadow = false;
  return m;
};
export function reelB(b, r, z = 0, c1 = '#efe0c0', c2 = '#5b2d1c', d = 0.1) {
  b.cyl(0, 0, z, r * 0.82, d * 0.7, 'z', c2, 20);
  b.ring(0, 0, z, r * 0.92, r * 0.09, 'z', c1, 20, 6);
  b.cyl(0, 0, z, r * 0.32, d * 1.2, 'z', c1, 12);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.4,
      x = Math.cos(a),
      y = Math.sin(a),
      px = -y * r * 0.1,
      py = x * r * 0.1,
      zz = z + d * 0.5;
    b.quad(
      [x * r * 0.2 + px, y * r * 0.2 + py, zz],
      [x * r * 0.2 - px, y * r * 0.2 - py, zz],
      [x * r * 0.92 - px, y * r * 0.92 - py, zz],
      [x * r * 0.92 + px, y * r * 0.92 + py, zz],
      c1,
    );
  }
  b.cyl(0, 0, z + 0.02, r * 0.12, d * 1.3, 'z', '#1c1210', 8);
  return b;
}
let rgeo = {};
export function deckReel(r: number, c1?: string, c2?: string) {
  const k = r + (c1 || '');
  rgeo[k] ??= reelB(B(), r, 0, c1, c2).geo();
  const m = new THREE.Mesh(rgeo[k], MAT.lit);
  m.castShadow = true;
  return m;
}
export const addMat = (c, o = 1) =>
  new THREE.MeshBasicMaterial({
    color: c,
    transparent: true,
    opacity: o,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
let halo;
export function glowSprite(c, s, o = 0.7) {
  halo ??= tex(
    canvas(128, 128, g => {
      const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      r.addColorStop(0, 'rgba(255,255,255,.55)');
      r.addColorStop(0.22, 'rgba(255,255,255,.2)');
      r.addColorStop(0.6, 'rgba(255,255,255,.04)');
      r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r;
      g.fillRect(0, 0, 128, 128);
    }),
  );
  const m = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: halo, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  m.scale.set(s, s, 1);
  return m;
}

const cache: any = {};
export const cm = (k, f) => {
  cache[k] ??= f();
  return cache[k].clone();
};
export const textTex = (lines, col = '#ffb23c', bg = '#170c04', pad = false) =>
  tex(
    canvas(320, 200, (g, w, h) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      const n = lines.length;
      lines.forEach((l, i) => {
        let z = 44;
        while (z > 18 && drawLine(g, l, pad, null, 0, z, col, bg) > w - 26) z -= 2;
        drawLine(g, l, pad, w / 2, h / 2 + (i - (n - 1) / 2) * 66, z, col, bg);
      });
      g.fillStyle = 'rgba(0,0,0,.2)';
      for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2);
    }),
  );
export const signTex = (lines: string[], col?: string, bg?: string) => {
  const k = textTex(lines, col, bg);
  return [k, lines.some(l => l.includes('{')) ? textTex(lines, col, bg, true) : k];
};
export const holoTex = k => {
  const label = k === 'tap' ? '{rew}❚❚' : `{${k}}`;
  return tex(
    canvas(240, 150, (g, w, h) => {
      g.fillStyle = 'rgba(6,20,14,.88)';
      g.beginPath();
      g.roundRect(4, 4, w - 8, h - 8, 22);
      g.fill();
      g.strokeStyle = '#7dffbe';
      g.lineWidth = 5;
      g.stroke();
      let z = 92;
      while (z > 30 && drawLine(g, label, G.pad, null, 0, z, '#7dffbe', '#06140e') > w - 44) z -= 4;
      drawLine(g, label, G.pad, w / 2, h / 2, z, '#7dffbe', '#06140e');
    }),
  );
};
let lt;
export function laserTex() {
  return (lt ??= tex(
    canvas(64, 4, g => {
      const r = g.createLinearGradient(0, 0, 64, 0);
      r.addColorStop(0, 'rgba(255,255,255,0)');
      r.addColorStop(0.5, 'rgba(255,255,255,.9)');
      r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r;
      g.fillRect(0, 0, 64, 4);
    }),
  ));
}
