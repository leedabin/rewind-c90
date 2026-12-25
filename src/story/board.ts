/** 스토리보드: 장면은 실제 방을 카메라로 찍어 만든다. need가 참이거나 해당 녹음을 주우면 열린다. */
import type { Save } from '../engine/types.ts';

export interface Scene {
  t: string;
  d: string;
  /** [방, x, y, 거리] */
  at: [string, number, number, number];
  log?: number;
  need?(s: Save): unknown;
  nul?: boolean;
}
export const SCENES: Scene[] = [
  { t: '출발', d: '우주 방송국 C-90. 남은 녹음은 하나, 데키의 가슴 안에 있다.', at: ['dock', 6, 6, 15], need: () => true },
  { t: '0이 된 밤', d: '디지털은 하룻밤에 사라졌다. 손으로 옮기는 테이프만 남았다.', at: ['dock', 46, 6, 15], log: 0 },
  { t: '되감기를 줍다', d: '테이프 보관소. 데키는 자기 시간을 되감는 법을 익혔다.', at: ['archive', 12, 6, 14], need: s => s.abil.rew },
  { t: '명령 없이 돌아간 헤드', d: 'NULL은 테이프를 만질 몸이 필요했다.', at: ['deck2', 14, 7, 14], log: 1 },
  { t: 'NULL의 질문', d: '아무도 듣지 않는 목소리를 왜 보관하지?', at: ['server', 24, 7, 16], log: 2 },
  { t: '격벽이 닫히다', d: '챔버의 문이 잠기고, 결함들이 데키를 에워쌌다.', at: ['arena', 18, 7, 16], need: s => s.abil.dash },
  { t: '두 번째 도약', d: '빈 공중을 한 번 더 디뎠다. 못 가던 길이 보였다.', at: ['twin', 14, 7, 14], need: s => s.abil.dbl },
  { t: '마지막 당직', d: '부러진 탭 하나, 목에 감은 3초. 데키가 이렇게 생긴 이유.', at: ['deck3', 12, 7, 14], log: 3 },
  { t: '밖에서 본 방송국', d: '방송국은 거대한 카세트였다. 그리고 뒷면이 있었다.', at: ['hull', 34, 7, 20], log: 5 },
  { t: '빨간불', d: '“처음부터 다시 할게.” 연습 녹음이 남아 있었다.', at: ['secret2', 22, 9, 15], log: 4 },
  { t: '물에 잠긴 서가', d: '들러붙은 테이프들. 누군가 여기서 끝까지 물을 퍼냈다.', at: ['wetlock', 40, 12, 18], log: 6 },
  { t: '연필 한 자루', d: '늘어진 테이프를 감는 법은 어디서나 같다.', at: ['flooded', 31, 6, 16], log: 7 },
  { t: '목도리를 걸다', d: '풀어서 걸면 된다고 했다. 바닥이 없어도 길이 되었다.', at: ['tangle', 24, 7, 15], need: s => s.abil.wire },
  { t: '멈춘 소리', d: '지나가던 소리가 그 자리에 굳었다. 처음부터 계단이었다.', at: ['still', 15, 7, 15], need: s => s.abil.pause },
  { t: '메아리 없는 방', d: '소리에도 모양이 있다고 누군가 적어 두었다.', at: ['hall', 40, 24, 18], log: 10 },
  { t: '이어서, 재생', d: '떨리는 목소리를 멈춰 두었던 자리.', at: ['console', 12, 26, 17], log: 11 },
  { t: '한쪽씩', d: '한 번에 한쪽 덱만 돈다. 발을 구르면 차례가 바뀌었다.', at: ['deck6', 46, 9, 15], log: 12 },
  { t: '둘이 하는 일', d: '하나는 들려주고 하나는 받아 적는다.', at: ['deck2', 50, 9, 14], log: 13 },
  { t: '소거실', nul: true, d: '별을 등지고 NULL이 떠 있었다.', at: ['boss', 15, 7, 21], need: s => s.seen?.boss || s.done },
  { t: '재생', d: '가슴속 테이프가 돌았다. 오늘 저녁은 카레라고 했다.', at: ['boss', 15, 6, 15], need: s => s.done },
];
export const sceneOpen = (s: Scene, save: Save) => (s.need ? !!s.need(save) : !!save.got['log:' + s.log]);
