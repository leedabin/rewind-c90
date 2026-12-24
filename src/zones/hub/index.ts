import type { ZoneDef } from '../../engine/types.ts';
import { rooms } from './rooms.ts';
import { song } from './song.ts';

export const hub: ZoneDef = {
  id: 'hub',
  name: '릴 샤프트',
  tag: 'REEL HUB',
  mapColor: '#a08a1e',
  enemies: [],
  rooms,
  palette: {
    wall: '#9d9a62',
    wall2: '#86844f',
    deep: '#1b1c0e',
    lip: '#f0c63a',
    lip2: '#4a4a24',
    bg: '#4a4c2a',
    bg2: '#363a20',
    fog: '#17190c',
    amb: '#f3eeb0',
    gnd: '#22240f',
    acc: '#ffe169',
    acc2: '#efe0c0',
    key: '#fff6cf',
    sun: 2.5,
    hemi: 1.1,
  },
  song,
};
