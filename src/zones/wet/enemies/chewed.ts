import type { EnemyDef } from '../../../engine/types.ts';

/** 캡스턴에 씹힌 채 흔들리는 릴. 떼어 내면 그 캡스턴을 데키가 쓸 수 있다. x0, y0는 캡스턴 자리 */
interface State {
  len?: number;
  a: number;
}
export const chewed: EnemyDef<State> = {
  type: 'chewed',
  zone: 'wet',
  size: [1.2, 1.2],
  text: {
    name: '씹힌 릴',
    def: '기계가 테이프를 물고 놓지 않는 결함',
    weak: ['spin', 'jump'],
    desc: '캡스턴에 테이프가 엉켜 끝없이 흔들린다. 떼어 내면 빈 캡스턴이 남는다.',
    more: '물린 테이프를 펴 보면 같은 하루가 녹음되어 있다. 누군가 매일 여기 들러 “아직 있니” 하고 물었다.',
  },
  step({ e }) {
    const len = e.len ?? 4.2,
      a = Math.sin(e.t * (e.hard ? 3.1 : 2.4) + e.x0) * 1.02;
    e.a = a;
    e.x = e.x0 + 0.5 + Math.sin(a) * len - e.w / 2;
    e.y = e.y0 + 0.5 - Math.cos(a) * len - e.h / 2;
  },
};
