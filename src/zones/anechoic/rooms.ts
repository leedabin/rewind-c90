import type { RoomDef } from '../../engine/types.ts';

export const rooms: RoomDef[] = [
  { id: 'quiet', name: '방음문', size: [2, 2], gray: true },
  { id: 'wedge', name: '흡음 회랑', size: [2, 1], gray: true },
  {
    id: 'hall', name: '잔향 없는 홀', size: [2, 2], gray: true,
    ents: [['mini', 41, 3, { k: 'meter', x1: 24, x2: 58, top: 4, safe: [40, 51] }], ['door', 23, 3, { w: 1, h: 28, key: 'meter', open: 1 }], ['door', 44, 1, { w: 4, h: 1, key: 'meter', open: 1 }], ['mod', 36, 3, { k: 'scope', by: 'meter' }]],
  },
  { id: 'deck5', name: '중계 덱 E', size: [2, 1], gray: true, ents: [['deck', 28, 3]] },
  { id: 'mics', name: '마이크 숲', size: [2, 2], gray: true },
  { id: 'still', name: '정지의 방', size: [2, 2], gray: true, ents: [['ability', 28, 3, { a: 'pause' }]] },
  { id: 'console', name: '믹싱 콘솔', size: [2, 2], gray: true },
];
