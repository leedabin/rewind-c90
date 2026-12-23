import type { EnemyDef } from '../../../engine/types.ts';

export const feedback: EnemyDef = {
  type: 'feedback',
  zone: 'server',
  size: [1, 0.8],
  spiky: true,
  text: {
    name: '피드백',
    def: '나간 소리가 되돌아와 커지는 울림',
    weak: ['spin'],
    desc: '자기 소리를 되먹어 바늘이 돋았다. 밟으면 다친다. 옆에서 스핀으로 친다.',
    more: '처음 지른 소리는 “거기 누구 있어요?”였다. 돌아온 대답도 자기 목소리였다.',
  },
  step({ walk }) {
    walk(1.5);
  },
};
