import type { RoomDef } from '../../engine/types.ts';

export const rooms: RoomDef[] = [
  { id: 'quiet', name: '방음문', size: [2, 2], gray: true },
  { id: 'wedge', name: '흡음 회랑', size: [2, 1], gray: true },
  { id: 'hall', name: '잔향 없는 홀', size: [2, 2], gray: true },
  { id: 'deck5', name: '중계 덱 E', size: [2, 1], gray: true, ents: [['deck', 28, 3]] },
  { id: 'mics', name: '마이크 숲', size: [2, 2], gray: true },
  { id: 'still', name: '정지의 방', size: [2, 2], gray: true, ents: [['ability', 28, 3, { a: 'pause' }]] },
  { id: 'console', name: '믹싱 콘솔', size: [2, 2], gray: true },
];
