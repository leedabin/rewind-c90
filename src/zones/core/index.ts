import type { ZoneDef } from '../../engine/types.ts';
import { hum } from './enemies/hum.ts';
import { click } from './enemies/click.ts';
import { rooms } from './rooms.ts';

export const core: ZoneDef = {
  id: 'core',
  name: '메탈 코어',
  tag: 'TYPE IV · METAL',
  mapColor: '#c43a30',
  enemies: [hum, click],
  rooms,
  palette: {
    wall: '#4b4346',
    wall2: '#3c3538',
    deep: '#0c0709',
    lip: '#7a6a68',
    lip2: '#251c1f',
    bg: '#2b1a1a',
    bg2: '#1c1114',
    fog: '#1a0704',
    amb: '#ff9c78',
    gnd: '#ff3d0c',
    acc: '#ff5a1c',
    acc2: '#ff7a1c',
    key: '#ffc7a0',
    sun: 1.7,
    hemi: 1.35,
  },
  song: {
    bpm: 126,
    ch: [
      [40, 52, 55, 59],
      [40, 52, 55, 59],
      [36, 52, 55, 60],
      [39, 51, 54, 59],
    ],
    drums: 2,
    arp: 2,
    mel: [76, , 75, , 76, , , , 71, , , , , , 67, , 66, , 67, , 71, , , , , , , , , , , ,],
  },
};
