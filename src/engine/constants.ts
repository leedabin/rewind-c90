/** 방 하나는 30x17 타일짜리 셀을 가로 w개, 세로 h개 차지한다. */
export const CW = 30;
export const CH = 17;
export const T = { AIR: 0, SOLID: 1, ONEWAY: 2, SPIKE_U: 3, SPIKE_D: 4, CONV_R: 5, CONV_L: 6, NOISE: 7 } as const;

/** 데키의 몸 크기 */
export const PW = 0.72;
export const PH = 1.25;

/** 조작감 튜닝 값. 여기만 만지면 손맛이 바뀐다. */
export const K = {
  run: 8.2,
  acc: 85,
  airAcc: 58,
  fric: 95,
  airFric: 26,
  gUp: 54,
  gDown: 66,
  gCut: 130,
  maxFall: 21,
  jump: 19.2,
  djump: 17.2,
  coyote: 0.09,
  buffer: 0.13,
  dash: 21,
  dashT: 0.18,
  dashCd: 0.32,
  spinT: 0.36,
  spinCd: 0.16,
  bounce: 26,
  stomp: 14,
  stompHi: 20,
  conv: 4.2,
  /** 목도리 와이어: 닿는 거리, 감긴 길이의 범위, 흔들림 */
  hookR: 4.6,
  ropeMin: 1.6,
  ropeMax: 4,
  ropeMid: 2.8,
  ropeV: 9,
  swingG: 48,
  swingPush: 17,
  swingMax: 15,
  swingArc: 1.9,
  flingUp: 12.5,
  flingMax: 21,
  /** 물줄기에 젖어 있는 시간과, 한 번 휘둘러 털어 내는 양 */
  wet: 2.6,
  shake: 1.7,
  /** 되감기: 목도리 3초 + 여유. 1배속으로 시작해 1.7배속까지, 세계는 (배속/rewWorld)로 느려진다. */
  hist: 192,
  rewSlow: 1,
  rewFast: 1.7,
  rewWorld: 3.6,
  rewCost: 11,
  rewBase: 7,
  /** 일시정지: 이보다 짧게 누르면 멈춘다. 멈춰 있는 시간과 드는 테이프. 큰 적과 싸울 때는 짧다 */
  tap: 0.17,
  pause: 3.4,
  pauseFight: 1.6,
  pauseCost: 15,
  regenTo: 48,
  regen: 7,
  reelsPerCell: 40,
} as const;

/** 녹음 레벨: 행동이 채우고, 가득 차면 타이틀곡을 터뜨릴 수 있다. */
export const FLOW = { kill: 17, deflect: 17, crate: 4, dash: 2.5, djump: 2.5, hit: 40, repeat: 0.5 } as const;
/** 이 횟수만큼 잡은 적은 하이 바이어스(빠르고 보상이 큰 적)로 돌아온다. */
export const MASTERY = 6;
/** 출입구에서 이 거리 안에는 적과 함정을 두지 않는다. tests/rules.ts가 검사한다. */
export const DOOR_CLEAR = { enemy: 10, hazard: 6 } as const;
