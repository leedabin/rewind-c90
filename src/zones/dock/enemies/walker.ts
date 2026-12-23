import type { EnemyDef } from '../../../engine/types.ts';

export const walker: EnemyDef = {
  type: 'walker',
  zone: 'dock',
  size: [1, 0.85],
  text: {
    name: '와우',
    def: '테이프 속도가 느리게 출렁이는 결함',
    weak: ['spin', 'jump'],
    desc: '갑판에서 짐을 나르던 운반용 플레이어. 속도 조절기가 고장 난 뒤로 같은 길만 오간다.',
    more: '안테나는 아직도 하역 시간표를 받는다. 마지막 하역은 오래전에 끝났다.',
  },
  step({ walk }) {
    walk(2.1);
  },
};
