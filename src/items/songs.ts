/**
 * 믹스테이프의 곡. 넣은 곡의 패시브는 항상 작동하고 데키의 몸에 부품으로 보인다.
 * 맨 앞 곡이 타이틀곡이다. 녹음 레벨이 가득 찼을 때 플레이어가 원하는 순간에 터뜨린다.
 */
import type { SongId } from '../engine/types.ts';

export interface Song {
  name: string;
  len: number;
  col: string;
  /** 항상 작동하는 효과 */
  passive: string;
  /** 몸에 붙는 부품 */
  look: string;
  drop: string;
  dropText: string;
  /** 드롭이 이어지는 시간(초) */
  dur: number;
}
export const SONGS: Record<SongId, Song> = {
  up: {
    name: '업템포',
    len: 8,
    col: '#e7ab3c',
    passive: '더 빨리 달린다',
    look: '발뒤꿈치 모터',
    drop: '배속 질주',
    dropText: '5초 동안 폭주한다. 부딪힌 적과 상자가 부서진다',
    dur: 5,
  },
  bass: {
    name: '헤비 베이스',
    len: 10,
    col: '#e2622b',
    passive: '스핀이 넓어진다',
    look: '어깨 스피커',
    drop: '저음 폭발',
    dropText: '충격파가 세 번 퍼진다. 단단한 적도 부순다',
    dur: 1,
  },
  magnet: {
    name: '자석 발라드',
    len: 8,
    col: '#e06ab4',
    passive: '릴을 끌어온다',
    look: '말굽자석 뿔',
    drop: '대흡인',
    dropText: '주변의 적과 릴을 모조리 끌어와 부순다',
    dur: 1.5,
  },
  cancel: {
    name: '노이즈 캔슬',
    len: 12,
    col: '#25c2b5',
    passive: '피해를 한 번 막고 14초 뒤 다시 찬다',
    look: '몸을 감싼 막',
    drop: '무음',
    dropText: '4초 동안 탄과 레이저를 포함한 모든 피해를 지운다',
    dur: 4,
  },
  echo: {
    name: '에코',
    len: 10,
    col: '#5a96f0',
    passive: '스핀한 자리를 메아리가 한 번 더 친다',
    look: '뒤따르는 잔상',
    drop: '재연',
    dropText: '지난 3초의 데키가 나타나 그 길을 다시 달리며 적을 친다',
    dur: 3,
  },
  lull: {
    name: '자장가',
    len: 14,
    col: '#a48cf0',
    passive: '릴 28개마다 체력이 찬다',
    look: '떠다니는 음표',
    drop: '느린 밤',
    dropText: '6초 동안 데키만 빼고 세상이 느려진다',
    dur: 6,
  },
  blank: {
    name: '공테이프',
    len: 4,
    col: '#cfc8bb',
    passive: '되감기 테이프를 덜 쓴다',
    look: '하얀 목도리',
    drop: '덮어쓰기',
    dropText: '체력 1칸과 되감기 테이프를 채운다',
    dur: 0.4,
  },
};
export const SONG_IDS = Object.keys(SONGS) as SongId[];
