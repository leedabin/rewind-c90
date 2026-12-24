/**
 * 세계 지도. 방의 위치와 문은 전부 여기에 있다. 방 안의 내용은 zones/<구역>/rooms.ts에 둔다.
 * 단위는 셀(30x17 타일), 원점은 왼쪽 아래. 전체는 16x12칸으로, 외벽에서 보면 카세트 한 면이 된다.
 */
import type { AbilityId, Need, PowerId } from '../engine/types.ts';

/** 방: [왼쪽, 아래] */
export const PLACE: Record<string, [number, number]> = {
  // 하역 갑판
  dock: [0, 0], deck1: [3, 0], crane: [3, 1], belt: [5, 0], archive: [8, 0], manifest: [0, 2], lift: [2, 2], secret2: [6, 2],
  // 크롬 서버실
  drop: [0, 3], tunnel: [2, 3], coolant: [2, 4], exchange: [6, 3], secret1: [0, 5], arena: [1, 5], server: [3, 5], deck2: [6, 5],
  // 가운데 통로
  shaft: [8, 2], winder: [8, 6],
  // 습식 보관고
  flooded: [10, 0], drain: [12, 0], tangle: [12, 1], mold: [14, 0], wetlock: [10, 2], dehum: [12, 2], deck4: [14, 2],
  // 무향 녹음실
  quiet: [10, 4], wedge: [12, 4], deck5: [12, 5], hall: [14, 4], console: [10, 6], still: [12, 6], mics: [14, 6],
  // 안테나 외벽
  airlock: [10, 8], deck6: [10, 9], twin: [12, 8], dish: [14, 8], hull: [10, 10], mast: [14, 11],
  // 메탈 코어
  deck3: [6, 8], metal: [3, 8], furnace: [0, 7], mag: [0, 9], press: [3, 10], boss: [5, 10], flip: [8, 9],
};

/**
 * 전원 격벽. 적힌 방의 차단기를 모두 올려야 열린다. 먼저 닫힌 문을 보여 주고, 멀리 돌아다닌 끝에 열리게 한다.
 * had: 이 능력을 이미 가진 예전 저장에서는 열린 것으로 본다.
 */
export const POWER: Record<PowerId, { on: string[]; had: AbilityId }> = {
  power1: { on: ['manifest'], had: 'rew' },
  power2: { on: ['tunnel', 'coolant'], had: 'dash' },
};

export interface Link {
  a: string; b: string;
  /** side: 왼쪽 방 a와 오른쪽 방 b 사이의 옆문. at은 a 기준 바닥 높이 */
  /** hatch: 아래 방 a와 위 방 b 사이의 통로. at은 a 기준 가로 위치 */
  kind: 'side' | 'hatch';
  at: number;
  need: Need[];
}
const side = (a: string, b: string, at: number, ...need: Need[]): Link => ({ a, b, kind: 'side', at, need });
const hatch = (a: string, b: string, at: number, ...need: Need[]): Link => ({ a, b, kind: 'hatch', at, need });

/** need는 문 자체의 조건이다. 지형 때문에 필요한 능력은 tools/world.ts가 계산한다. */
export const LINKS: Link[] = [
  // --- 하역 갑판
  side('dock', 'deck1', 3), side('deck1', 'belt', 3), side('belt', 'archive', 3, 'power1'), hatch('archive', 'shaft', 44),
  side('dock', 'crane', 20), side('crane', 'belt', 3), hatch('crane', 'lift', 40),
  hatch('dock', 'manifest', 24, 'power1'), side('manifest', 'lift', 3),
  side('lift', 'secret2', 3, 'pause'), side('secret2', 'shaft', 3, 'dash'),
  hatch('lift', 'tunnel', 100, 'dash'), hatch('manifest', 'drop', 14, 'wire'),
  // --- 크롬 서버실
  side('deck2', 'shaft', 3), side('server', 'deck2', 3), side('arena', 'server', 3, 'power2'),
  hatch('drop', 'arena', 34), side('secret1', 'arena', 20),
  side('drop', 'tunnel', 3), side('tunnel', 'exchange', 3), side('exchange', 'shaft', 3),
  side('drop', 'coolant', 20, 'wire'), hatch('tunnel', 'coolant', 60), side('coolant', 'exchange', 3), hatch('coolant', 'server', 100, 'mag'),
  // --- 가운데 통로에서 세 구역으로. 어느 쪽을 먼저 가도 된다
  side('shaft', 'wetlock', 20, 'dash'), side('shaft', 'quiet', 37, 'dash'), hatch('shaft', 'winder', 40, 'dash'),
  // --- 습식 보관고
  hatch('flooded', 'wetlock', 14), side('flooded', 'drain', 3), side('drain', 'mold', 3), side('tangle', 'mold', 3),
  hatch('tangle', 'dehum', 40, 'wire'), side('wetlock', 'dehum', 3, 'wire'), side('dehum', 'deck4', 3), hatch('mold', 'deck4', 30),
  hatch('deck4', 'hall', 44, 'wire'),
  // --- 무향 녹음실
  side('quiet', 'wedge', 3), side('wedge', 'hall', 3), side('quiet', 'deck5', 20), side('deck5', 'hall', 3),
  hatch('hall', 'mics', 14), side('still', 'mics', 3), side('console', 'still', 3, 'pause'), hatch('quiet', 'console', 44, 'pause'),
  side('winder', 'console', 3, 'pause'), hatch('mics', 'dish', 30, 'pause'),
  // --- 안테나 외벽
  side('winder', 'airlock', 37), side('airlock', 'twin', 9, 'dbl'), hatch('airlock', 'deck6', 14), side('deck6', 'twin', 3, 'dbl'),
  side('twin', 'dish', 20), hatch('deck6', 'hull', 5), side('hull', 'dish', 3), side('hull', 'mast', 20), hatch('dish', 'mast', 40),
  // --- 메탈 코어: 세 능력이 모두 있어야 열린다
  side('deck3', 'winder', 3, 'wire', 'pause', 'dbl'), side('metal', 'deck3', 3), side('furnace', 'metal', 20), hatch('furnace', 'mag', 40),
  side('mag', 'press', 20, 'mag'), hatch('metal', 'press', 20, 'mag'), side('press', 'boss', 3),
  // --- 보스 너머: B면으로 뒤집히는 자리
  side('boss', 'flip', 3, 'null'), hatch('winder', 'flip', 28, 'null'),
];
