import type { ZoneDef } from '../../engine/types.ts';
import { rooms } from './rooms.ts';

export const anechoic: ZoneDef = {
  id: 'anechoic',
  name: '무향 녹음실',
  tag: 'DEAD ROOM',
  mapColor: '#54658f',
  enemies: [],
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
  song: {
    bpm: 60,
    ch: [
      [33, 57, 60, 64],
      [33, 57, 60, 64],
      [29, 57, 60, 65],
      [31, 55, 59, 62],
    ],
    drums: 0,
    arp: 0,
    mel: [76, , , , , , , , , , , , , , , , 72, , , , , , , , , , , , , , , ,],
  },
};
