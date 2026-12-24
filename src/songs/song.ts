/**
 * 믹스테이프의 곡 하나. 넣은 곡의 give는 항상 작동하고 데키의 몸에 부품으로 보인다.
 * 맨 앞 곡이 타이틀곡이다. 녹음 레벨이 가득 찼을 때 플레이어가 원하는 순간에 터뜨린다.
 * 글, 규칙, 소리는 <이름>.ts에, 몸에 붙는 부품과 연출은 <이름>.view.ts에 둔다.
 */
import type { Ent, Frame } from '../engine/types.ts';
import type { Sim } from '../game/sim.ts';

/** 터뜨린 곡. t: 지난 시간, n: 그 안에서 센 횟수 */
export interface Drop {
  t: number;
  dur: number;
  n: number;
  path?: Frame[];
  hit?: Set<Ent>;
}
export interface SongDef {
  name: string;
  len: number;
  col: string;
  /** 항상 작동하는 효과를 적은 글 */
  passive: string;
  /** 몸에 붙는 부품 */
  look: string;
  drop: string;
  dropText: string;
  /** 드롭이 이어지는 시간(초) */
  dur: number;

  /** 끼워 두면 항상 작동한다 */
  give?: {
    /** 달리기, 스핀 크기, 되감기에 드는 테이프의 배율 */
    run?: number;
    spin?: number;
    rewind?: number;
    /** 릴을 끌어오는 거리 */
    pull?: number;
    /** 피해를 한 번 막고 다시 차는 데 걸리는 초 */
    guard?: number;
    /** 스핀한 자리를 이만큼 뒤에 한 번 더 친다 */
    echo?: number;
    /** 릴 몇 개마다 체력이 차는지 */
    reels?: number;
  };
  /** 터뜨린 동안만 작동한다 */
  burst?: {
    run?: number;
    pull?: number;
    /** 데키만 빼고 세상이 흐르는 빠르기 */
    slow?: number;
    /** 다치지 않는다 */
    safe?: true;
    /** 몸에 닿은 탄이 사라진다 */
    mute?: true;
    /** 부딪힌 적이 쓰러진다 */
    ram?: true;
  };
  /** 터뜨리는 순간과, 이어지는 동안 */
  start?(sim: Sim, d: Drop): void;
  step?(sim: Sim, d: Drop, dt: number): void;

  /** 터뜨릴 때의 소리. muffle: 그동안 배경 음악을 이 높이 아래로 눌러 둔다 */
  sound: { notes: number[]; long?: number; gap?: number; soft?: true; fade?: true; muffle?: number };
  /** 터뜨린 동안 화면이 곡의 색으로 물드는 정도 */
  dim?: number;
  whiteScarf?: true;
}
