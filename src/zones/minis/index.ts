/** 중간보스 목록. 화면 쪽은 views.ts */
import type { MiniDef } from '../../engine/mini.ts';
import { dub } from './dub.ts';
import { grip } from './grip.ts';
import { keeper } from './keeper.ts';
import { stereo } from './stereo.ts';
import { tension } from './tension.ts';

export const MINIS: Record<string, MiniDef> = { grip, dub, tension, keeper, stereo };
