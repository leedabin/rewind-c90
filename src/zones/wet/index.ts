import type { ZoneDef } from '../../engine/types.ts';
import { chewed } from './enemies/chewed.ts';
import { puff } from './enemies/puff.ts';
import { shed } from './enemies/shed.ts';
import { rooms } from './rooms.ts';
import { song } from './song.ts';

export const wet: ZoneDef = {
  id: 'wet',
  name: '습식 보관고',
  tag: 'STICKY SHED',
  mapColor: '#4d7f4a',
  enemies: [shed, puff, chewed],
  rooms,
  palette: {
    wall: '#8f9c86',
    wall2: '#788671',
    deep: '#10180f',
    lip: '#b8d06a',
    lip2: '#36452f',
    bg: '#2c3a2c',
    bg2: '#212e24',
    fog: '#0c140d',
    amb: '#cfe8b8',
    gnd: '#14251a',
    acc: '#a8e05a',
    acc2: '#6fb0a0',
    key: '#eaf7d8',
    sun: 2.0,
    hemi: 1.1,
  },
  song,
};
