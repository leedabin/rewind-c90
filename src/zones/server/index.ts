import type { ZoneDef } from '../../engine/types.ts';
import { feedback } from './enemies/feedback.ts';
import { flutter } from './enemies/flutter.ts';
import { hiss } from './enemies/hiss.ts';
import { rooms } from './rooms.ts';
import { song } from './song.ts';

export const server: ZoneDef = {
  id: 'server',
  name: '크롬 서버실',
  tag: 'TYPE II · CHROME',
  mapColor: '#1f9f97',
  enemies: [feedback, flutter, hiss],
  rooms,
  palette: {
    wall: '#cfdde0',
    wall2: '#b4c8cd',
    deep: '#071a22',
    lip: '#eafcff',
    lip2: '#1d4954',
    bg: '#12323d',
    bg2: '#0b2430',
    fog: '#051820',
    amb: '#a9e6f5',
    gnd: '#06303a',
    acc: '#35e6ff',
    acc2: '#35c9dd',
    key: '#e6fbff',
    spike: '#ff8a5c',
    sun: 2.2,
    hemi: 1.0,
  },
  song,
};
