/**
 * 적, 중간보스의 모델과 구역의 무대. 정해진 자리에 파일을 만들면 저절로 실리므로 이 파일은 고칠 일이 없다.
 * 모델을 빠뜨리면 tests/deps.ts가 알려 준다.
 */
import type { EnemyName, ZoneId } from '../engine/types.ts';
import type { View } from '../view/entity.ts';
import type { Stage } from '../view/stagekit.ts';
import type { MiniName } from './minis/index.ts';

/** 파일 이름(또는 폴더 이름) → 내보낸 것 */
const named = <T>(files: Record<string, T>, at: RegExp) => Object.fromEntries(Object.entries(files).map(([f, v]) => [at.exec(f)![1], v]));
const FILE = /([^/]+)\.view\.ts$/;

export const STAGES = named(import.meta.glob<Stage>('./*/stage.ts', { eager: true, import: 'stage' }), /([^/]+)\/stage\.ts$/) as Record<
  ZoneId,
  Stage
>;
export const ENEMY_VIEWS = named(import.meta.glob<View>('./*/enemies/*.view.ts', { eager: true, import: 'view' }), FILE) as Record<
  EnemyName,
  View
>;
export const MINI_VIEWS = named(import.meta.glob<View>('./minis/*.view.ts', { eager: true, import: 'view' }), FILE) as Record<
  MiniName,
  View
>;
