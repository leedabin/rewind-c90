/**
 * 능력 목록. planned는 아직 조작이 없는 능력으로, 지금은 색이 있는 문을 여는 열쇠 노릇만 한다.
 * 새 능력을 완성하는 순서는 docs/ROADMAP.md를 따른다.
 */
import type { AbilityId } from '../engine/types.ts';

export interface Ability {
  name: string;
  keyName: string;
  act: string;
  quote: string;
  col: string;
  desc: string;
  tips: string[];
  planned?: boolean;
  /** 화면 왼쪽 위에 버튼과 함께 보이는 기호 */
  mark?: string;
  /** 길게 누르는 동작과 버튼이 같다. 짧게 누른다 */
  tap?: true;
  /** 능력이 있어도 문 앞에서 직접 써야 열린다 */
  latch?: true;
}
export const ABILITIES: Record<AbilityId, Ability> = {
  rew: {
    name: '되감기',
    keyName: 'REW',
    act: 'rew',
    quote: '“넘어지면 되감아.”',
    col: '#ffb23c',
    mark: '◀◀',
    desc: '목도리에 감긴 테이프만큼 돌아간다. 감아 둔 길이가 3초라서 3초다.',
    tips: [
      '되감기는 것은 목에 감긴 테이프, 곧 데키 자신이다. 세계는 그대로 흐른다',
      '쓰러지는 순간에도 쓸 수 있다',
      '맞아서 깎인 녹음 레벨도 함께 돌아온다',
    ],
  },
  dash: {
    name: '빨리감기',
    keyName: 'FF',
    act: 'dash',
    quote: '“지루한 부분은 넘겨도 돼.”',
    col: '#7fe6ff',
    mark: '▶▶',
    desc: '짧게 돌진한다. 공중에서는 한 번.',
    tips: ['돌진하는 동안 레이저와 노이즈 장벽을 통과한다', '적이나 상자를 밟으면 공중에서 다시 쓸 수 있다'],
  },
  dbl: {
    name: '더블 덱',
    keyName: 'DUB',
    act: 'jump',
    quote: '“덱이 두 개면, 한 번 더.”',
    col: '#ff8adf',
    mark: '×2',
    latch: true,
    desc: '공중에서 한 번 더 뛴다.',
    tips: [
      '떨어지기 시작한 뒤에 쓰면 더 멀리 간다',
      '빨리감기와 번갈아 쓰면 넓은 가시밭도 건넌다',
      '적을 밟으면 다시 채워진다',
      '발을 구를 때마다 A 덱과 B 덱이 번갈아 돈다. 두 번 구르면 처음 덱으로 돌아온다',
      '릴이 하나만 도는 문은 앞에서 두 번 뛰면 나머지도 돈다',
    ],
  },
  wire: {
    name: '목도리 와이어',
    keyName: 'WIRE',
    act: 'spin',
    quote: '“풀어서 걸면 돼.”',
    col: '#e7ab3c',
    mark: '⌒',
    latch: true,
    desc: '공중에서 휘두른 목도리가 캡스턴에 감긴다. 흔들리다 뛰면 그 속도로 날아간다.',
    tips: [
      '위아래로 테이프를 감고 푼다. 짧게 감으면 빨리 흔들린다',
      '흔들리는 몸에 부딪힌 적은 부서진다',
      '젖은 테이프는 미끄러진다. 휘둘러서 물을 턴다',
      '셔터의 손잡이에도 걸린다',
    ],
  },
  pause: {
    name: '일시정지',
    keyName: 'PAUSE',
    act: 'rew',
    quote: '“잠깐만.”',
    col: '#9fd0ff',
    desc: '되감기 버튼을 짧게 누르면 데키만 빼고 테이프가 멎는다. 멎은 소리는 딱딱하다.',
    tips: [
      '확성기에서 나온 소리는 멎어 있는 동안 딛고 설 수 있다',
      '멎은 것에는 다치지 않는다. 가시는 원래부터 멎어 있었다',
      '한 번 더 짧게 누르면 다시 돌아간다. 남은 시간은 돌려받지 못한다',
      '쉬지 않고 도는 문은 곁에서 한 번 멈춰 주면 된다',
      '시한 문이 닫히기를 기다리는 시간도 멎는다',
    ],
    mark: '❚❚',
    tap: true,
    latch: true,
  },
  mag: {
    name: '자기화',
    keyName: 'BIAS',
    act: 'dash',
    quote: '“끌리는 대로.”',
    col: '#ff6a4a',
    desc: '설계 중. 지금은 붉은 문을 연다.',
    tips: [],
    planned: true,
  },
};
