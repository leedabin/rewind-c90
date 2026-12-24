import { shell } from '../../world/shell.ts';
import type { RoomDef } from '../../engine/types.ts';

export const rooms: RoomDef[] = [
  {
    id: 'deck3', name: '중계 덱 C', size: [2, 1],
    solids: [...shell(60, 17), [34, 7, 11, 1]], carve: [[49, 1, 4, 2]],
    ents: [['deck', 20, 3], ['crate', 35, 8], ['crate', 36, 8], ['crate', 37, 8], ['log', 43, 8, { n: 3 }], ['track', 40, 8, { k: 'lull' }], ['rubble', 49, 2, { w: 4, h: 1 }], ['tnt', 50, 3], ['parcel', 51, 1, { n: 8 }]],
    reels: [[35, 10, 8, 1, 0]],
  },
  {
    // 아래층은 오른쪽에서 왼쪽으로. 위층은 자기화를 얻은 뒤의 지름길
    id: 'metal', name: '메탈 회랑', size: [3, 2],
    solids: [...shell(90, 34), [14, 14, 62, 3], [68, 3, 2, 2], [55, 8, 3, 1], [44, 3, 3, 4], [23, 3, 3, 2], [52, 17, 4, 2]],
    carve: [[48, 1, 19, 2], [27, 1, 16, 2]], spikesU: [[48, 1, 19, 1], [27, 1, 16, 1]], spikesD: [[48, 13, 7, 1], [59, 13, 8, 1], [28, 13, 14, 1]],
    solids2: [[62, 1, 2, 3]], noise: [[39, 3, 1, 10], [31, 3, 1, 10]],
    oneway: [[8, 6, 5, 1], [2, 11, 5, 1], [16, 19, 4, 1], [23, 22, 4, 1], [16, 25, 4, 1], [21, 28, 4, 1], [78, 6, 5, 1], [84, 11, 4, 1]],
    ents: [['laser', 60.2, 2, { h: 11, on: 0.8, off: 1.2, ph: 0.2 }], ['click', 65.5, 7, { x2: 61.6, y2: 9 }], ['fall', 51, 7, { w: 2 }], ['hum', 42.4, 8.5], ['mover', 34, 6, { w: 2.4, x2: 36.6, y2: 6, per: 3 }], ['fall', 27.6, 5, { w: 2 }],
      ['press', 20, 3, { h: 11, w: 2, per: 1.9, ph: 0 }], ['press', 72, 3, { h: 11, w: 2, per: 2.1, ph: 0 }], ['crate', 17, 3], ['crate', 56, 9], ['crate', 57, 9], ['crate', 44, 7], ['click', 25, 5, { x2: 24.4, y2: 8 }], ['hum', 58.6, 10.5],
      ['hum', 53, 23], ['click', 66, 17, { x2: 60, y2: 17 }], ['press', 42, 17, { h: 14, w: 2, per: 2.2, ph: 0.5 }], ['crate', 70, 17], ['crate', 71, 17], ['crate', 72, 17], ['crate', 53, 19], ['crate', 54, 19]],
    reels: [[64, 6.6, 3, -1, 0.5], [49, 9.5, 5, 1, -0.2], [40, 8, 3, 0.9, 0], [28, 8, 3, 0.9, 0], [56, 21, 8, 1.2, 0], [28, 19, 8, 1.4, 0]],
  },
  {
    id: 'furnace', name: '용해로', size: [3, 2], gray: true,
    ents: [['mini', 18, 9, { k: 'ladle', x1: 1, x2: 34, top: 4 }], ['door', 34, 3, { w: 1, h: 28, key: 'ladle', open: 1 }], ['scarf', 18, 3, { key: 'a', by: 'ladle' }]],
  },
  { id: 'mag', name: '자기화 제단', size: [3, 2], gray: true, ents: [['ability', 58, 3, { a: 'mag' }]] },
  { id: 'press', name: '압연실', size: [2, 2], gray: true, ents: [['deck', 30, 3]] },
  {
    id: 'boss', name: '소거실', size: [3, 1],
    solids: [...shell(90, 17), [28, 7, 1, 7], [67, 7, 1, 7]], oneway: [[34, 6, 4, 1], [58, 6, 4, 1]], windows: [[31, 5, 34, 8]],
    ents: [['door', 28, 3, { w: 1, h: 4, key: 'in', open: 1 }], ['door', 67, 3, { w: 1, h: 4, key: 'out', open: 1 }], ['boss', 48, 9, { x1: 29, x2: 67 }], ['deck', 13, 3]],
  },
  { id: 'flip', name: '뒤집는 축', size: [2, 3], gray: true },
];
