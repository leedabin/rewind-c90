import type { RoomDef } from '../../engine/types.ts';

export const rooms: RoomDef[] = [
  { id: 'wetlock', name: '습기 계단', size: [2, 2], gray: true },
  { id: 'flooded', name: '침수 서가', size: [2, 2], gray: true },
  { id: 'drain', name: '배수로', size: [2, 1], gray: true },
  { id: 'mold', name: '곰팡이 온실', size: [2, 2], gray: true },
  { id: 'tangle', name: '얽힌 릴', size: [2, 1], gray: true, ents: [['ability', 24, 3, { a: 'wire' }]] },
  { id: 'dehum', name: '제습기실', size: [2, 2], gray: true },
  { id: 'deck4', name: '중계 덱 D', size: [2, 2], gray: true, ents: [['deck', 20, 3]] },
];
