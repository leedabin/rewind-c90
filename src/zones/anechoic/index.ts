import type { ZoneDef } from '../../engine/types.ts';
import { enemies } from './enemies/index.ts';
import { rooms } from './rooms.ts';
import { song } from './song.ts';

export const anechoic: ZoneDef = {
  id: 'anechoic',
  name: '무향 녹음실',
  tag: 'DEAD ROOM',
  mapColor: '#54658f',
  enemies,
  rooms,
  palette: {
    wall: '#7d86a0',
    wall2: '#69718a',
    deep: '#0c0e16',
    lip: '#c3cfee',
    lip2: '#2c3248',
    bg: '#23283a',
    bg2: '#1a1e2d',
    fog: '#0a0c14',
    amb: '#b9c6ea',
    gnd: '#171b2c',
    acc: '#9fc0ff',
    acc2: '#5d6fa8',
    key: '#eef2ff',
    sun: 1.9,
    hemi: 1.0,
  },
  song,
};
