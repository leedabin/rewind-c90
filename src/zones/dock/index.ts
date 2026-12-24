import type { ZoneDef } from '../../engine/types.ts';
import { walker } from './enemies/walker.ts';
import { dropout } from './enemies/dropout.ts';
import { rooms } from './rooms.ts';
import { song } from './song.ts';

export const dock: ZoneDef = {
  id: 'dock',
  name: '하역 갑판',
  tag: 'TYPE I · NORMAL',
  mapColor: '#e2622b',
  enemies: [walker, dropout],
  rooms,
  palette: {
    wall: '#cdb48a',
    wall2: '#b99c72',
    deep: '#2a1a17',
    lip: '#e2622b',
    lip2: '#5a3828',
    bg: '#6b4a38',
    bg2: '#55382c',
    fog: '#2a1712',
    amb: '#ffd9ae',
    gnd: '#3a1d14',
    acc: '#ff8a3c',
    acc2: '#e7ab3c',
    key: '#ffe2bd',
    sun: 2.7,
    hemi: 1.15,
  },
  song,
};
