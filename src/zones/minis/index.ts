/** 중간보스 목록. 화면 쪽은 minis.view.ts */
import type { MiniDef } from './rules.ts';
import { dub } from './dub.ts';
import { fader } from './fader.ts';
import { fan } from './fan.ts';
import { grip } from './grip.ts';
import { keeper } from './keeper.ts';
import { ladle } from './ladle.ts';
import { meter } from './meter.ts';
import { projector } from './projector.ts';
import { shredder } from './shredder.ts';
import { sorter } from './sorter.ts';
import { stereo } from './stereo.ts';
import { tension } from './tension.ts';

/** 만나게 되는 순서 */
export const MINIS = { grip, sorter, fan, dub, shredder, tension, keeper, meter, fader, stereo, projector, ladle } satisfies Record<
  string,
  MiniDef
>;
export type MiniName = keyof typeof MINIS;
