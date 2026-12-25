/**
 * 구역 목록. 새 구역은 폴더 하나와 이 파일의 한 줄, world/map.ts의 배치로 끝난다.
 * 화면 쪽(모델, 무대)은 views.ts가 따로 모은다. 여기서 three를 가져오면 Node 검사가 무거워진다.
 */
import type { EnemyDef, ZoneDef, ZoneId } from '../engine/types.ts';
import { anechoic } from './anechoic/index.ts';
import { antenna } from './antenna/index.ts';
import { core } from './core/index.ts';
import { dock } from './dock/index.ts';
import { hub } from './hub/index.ts';
import { server } from './server/index.ts';
import { wet } from './wet/index.ts';

export const ZONES: Record<ZoneId, ZoneDef> = { dock, server, hub, wet, anechoic, antenna, core };
export const ENEMIES: Record<string, EnemyDef> = Object.assign({}, ...Object.values(ZONES).map(z => z.enemies));
/** 적의 이름은 구역의 enemies/index.ts에서 나온다 */
export type EnemyName = keyof (typeof import('./anechoic/enemies/index.ts').enemies &
  typeof import('./antenna/enemies/index.ts').enemies &
  typeof import('./core/enemies/index.ts').enemies &
  typeof import('./dock/enemies/index.ts').enemies &
  typeof import('./server/enemies/index.ts').enemies &
  typeof import('./wet/enemies/index.ts').enemies);
