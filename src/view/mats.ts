/** 방과 물건이 함께 쓰는 재질. 렌더러가 시작할 때 한 번 만든다 */
import * as THREE from 'three';
import { canvas, decalTex, panelTex, rng, tex } from './kit.ts';

export let decal: any, mats: any;
export function initWorldMats() {
  decal = decalTex();
  const pt = panelTex();
  mats = {
    panel: new THREE.MeshStandardMaterial({ map: pt, vertexColors: true, roughness: 0.72, metalness: 0.03 }),
    decal: new THREE.MeshStandardMaterial({
      map: decal.map,
      emissiveMap: decal.emissiveMap,
      emissive: '#ffffff',
      emissiveIntensity: 1.5,
      roughness: 0.5,
    }),
    chrome: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16, metalness: 0.8, envMapIntensity: 2.6 }),
    noise: (() => {
      const c = canvas(64, 128, (g, w, h) => {
          const r = rng(5);
          for (let y = 0; y < h; y += 2)
            for (let x = 0; x < w; x += 2) {
              const v = r();
              g.fillStyle = `rgba(${(200 + v * 55) | 0},${(225 + v * 30) | 0},255,${v > 0.45 ? 0.25 + v * 0.6 : 0.08})`;
              g.fillRect(x, y, 2, 2);
            }
        }),
        t = tex(c, { near: 1, rep: 1 });
      return new THREE.MeshBasicMaterial({
        map: t,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        color: '#8fb4d8',
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      });
    })(),
    // 떨어지는 물과 고인 물
    fall: new THREE.MeshBasicMaterial({
      map: tex(
        canvas(64, 256, (g, w, h) => {
          const r = rng(9);
          g.fillStyle = 'rgba(150,225,205,.4)';
          g.fillRect(0, 0, w, h);
          for (let i = 0; i < 70; i++) {
            g.fillStyle = `rgba(235,255,248,${0.2 + r() * 0.6})`;
            g.fillRect((r() * w) | 0, (r() * h) | 0, 1 + r() * 3, 20 + r() * 70);
          }
        }),
        { rep: 1 },
      ),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      opacity: 0.8,
    }),
    water: new THREE.MeshStandardMaterial({
      color: '#5fae92',
      emissive: '#0f3a30',
      transparent: true,
      opacity: 0.8,
      roughness: 0.12,
      metalness: 0.35,
      side: THREE.DoubleSide,
      map: tex(
        canvas(256, 64, (g, w, h) => {
          const r = rng(3);
          g.fillStyle = '#8fc9b4';
          g.fillRect(0, 0, w, h);
          for (let i = 0; i < 60; i++) {
            g.fillStyle = r() > 0.5 ? 'rgba(240,255,250,.55)' : 'rgba(20,70,60,.35)';
            g.fillRect(r() * w, r() * h, 20 + r() * 60, 1 + r() * 2);
          }
        }),
        { rep: 1 },
      ),
    }),
    conv: (() => {
      const c = canvas(128, 32, g => {
          g.fillStyle = '#2b2422';
          g.fillRect(0, 0, 128, 32);
          g.fillStyle = '#e7ab3c';
          for (const x of [10, 74]) {
            g.beginPath();
            g.moveTo(x, 4);
            g.lineTo(x + 18, 4);
            g.lineTo(x + 34, 16);
            g.lineTo(x + 18, 28);
            g.lineTo(x, 28);
            g.lineTo(x + 16, 16);
            g.fill();
          }
        }),
        mk = () => new THREE.MeshStandardMaterial({ map: tex(c, { rep: 1 }), roughness: 0.8 });
      return { 1: mk(), '-1': mk() };
    })(),
  };
}
