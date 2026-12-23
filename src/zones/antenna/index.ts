import type { ZoneDef } from '../../engine/types.ts';
import { crosstalk } from './enemies/crosstalk.ts';
import { preecho } from './enemies/preecho.ts';
import { rooms } from './rooms.ts';

export const antenna: ZoneDef = {
  id: 'antenna',
  name: '안테나 외벽',
  tag: 'OPEN REEL',
  mapColor: '#6a55c8',
  enemies: [crosstalk, preecho],
  rooms,
  palette: {
    wall: '#e9e6df',
    wall2: '#cfccc6',
    deep: '#23202c',
    lip: '#ffffff',
    lip2: '#4c4760',
    bg: '#000',
    bg2: '#000',
    fog: '#07060f',
    amb: '#8f8cff',
    gnd: '#2a1c4a',
    acc: '#a78bff',
    acc2: '#e2622b',
    key: '#fff6ea',
    sun: 2.5,
    hemi: 0.7,
    spike: '#ff5a2c',
  },
  song: {
    bpm: 72,
    ch: [
      [36, 55, 62, 66],
      [38, 57, 62, 69],
      [33, 55, 60, 67],
      [40, 59, 64, 66],
    ],
    drums: 0,
    arp: 1,
    mel: [78, , , , , , 74, , , , , , , , , , 81, , , , , , 79, , , , 74, , , , , ,],
  },
};
