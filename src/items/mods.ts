/** 메뉴 기능도 아이템이다. 줍기 전에는 일시정지 메뉴에 빈 슬롯으로만 보인다. */
export interface Mod {
  name: string;
  /** 열리는 메뉴의 이름 */
  gives: string;
  desc: string;
  act: string;
}
/** 순서는 일시정지 메뉴의 순서다. 그림은 view/props/modicons.ts, 여는 화면은 app/screens.ts의 OPEN에 있다 */
export const MODS = {
  map: { name: '위치 추적기', gives: '지도', desc: '하역 화물에 붙이던 추적기. 지나온 방이 도면에 찍히기 시작한다.', act: 'map' },
  mixer: {
    name: '휴대용 믹서',
    gives: '믹스테이프',
    desc: '곡을 끼우면 데키의 몸이 달라진다. 맨 앞 곡은 녹음 레벨이 가득 찼을 때 터뜨릴 수 있다. 첫 곡 “업템포”가 들어 있다.',
    act: 'drop',
  },
  scope: { name: '결함 분석기', gives: '적 도감', desc: '처치한 적의 파형을 기록한다. 큰 적의 남은 체력도 읽어 낸다.', act: 'pause' },
  manual: {
    name: '사용 설명서',
    gives: '능력 도감',
    desc: '데키의 조립 상자에 있던 설명서. 여백에 누군가의 메모가 빼곡하다.',
    act: 'pause',
  },
  slides: {
    name: '슬라이드 환등기',
    gives: '스토리보드',
    desc: '지나온 장면을 한 장씩 비춘다. 녹음을 찾을수록 빈 칸이 채워진다.',
    act: 'pause',
  },
  diary: {
    name: '배달 일지',
    gives: '일지',
    desc: '데키가 쓰던 공책. 비뚤비뚤한 글씨로 첫 줄이 적혀 있다. 겪은 일이 생기면 한 줄씩 늘어난다.',
    act: 'pause',
  },
  travel: {
    name: '덱 연결 케이블',
    gives: '덱 이동',
    desc: '재생 덱끼리 잇는 케이블. 한 번 가 본 덱이라면 어디로든 옮겨 갈 수 있다. 옮겨 간 자리에 바로 녹음된다.',
    act: 'up',
  },
} satisfies Record<string, Mod>;
export type ModId = keyof typeof MODS;
