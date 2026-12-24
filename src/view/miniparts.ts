/** 중간보스 모델이 함께 쓰는 조각 */
import * as THREE from 'three';
import { addMat } from './parts.ts';

export const lampMat = () => new THREE.MeshBasicMaterial({ color: '#333' });
export const jolt = (e: any) => (e.flash > 0 ? (Math.random() - 0.5) * 0.28 : 0);
export const pool = <T extends THREE.Object3D>(g: THREE.Group, n: number, make: () => T) =>
  [...Array(n)].map(() => {
    const m = make();
    m.visible = false;
    g.add(m);
    return m;
  });
export const column = (col: string, a: number, w: number, h: number) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), addMat(col, a));
