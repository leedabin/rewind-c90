import type { Rect } from '../engine/types.ts';
/** 방의 바깥 껍데기: 바닥과 천장 3칸, 양쪽 벽 1칸 */
export const shell = (w: number, h: number): Rect[] => [
  [0, 0, w, 3],
  [0, h - 3, w, 3],
  [0, 0, 1, h],
  [w - 1, 0, 1, h],
];
