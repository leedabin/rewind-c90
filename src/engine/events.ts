/**
 * 일어난 일의 목록. 규칙은 sim.ev(이름, 내용)으로 알리고, 화면과 소리와 진동은 여기 적힌 것만 받는다.
 * 새 사건은 여기에 한 줄을 먼저 적는다. 이름이나 내용이 틀리거나 소리를 빠뜨리면 빌드가 알려 준다.
 */
import type { MiniName } from '../zones/minis/index.ts';
import type { AbilityId, EnemyName, ModId, PowerId, Pt, Room, SongId } from './types.ts';
import type { UpgradeId } from '../items/upgrades.ts';

/** 덧붙일 내용이 없는 사건 */
type None = Record<never, never>;

export interface GameEvents {
  // ---- 데키의 움직임
  jump: None;
  djump: None;
  dash: None;
  spin: None;
  /** v: 떨어진 빠르기 */
  land: { v: number };
  stomp: Pt;
  hook: Pt;
  letgo: None;
  /** 캡스턴에서 미끄러졌다. wet: 목도리가 젖어서 */
  slip: Pt & { wet?: boolean };
  soak: Pt;
  shake: None;
  sit: None;
  stand: None;
  heard: None;

  // ---- 피해와 되감기
  /** hz: 가시나 레이저처럼 자리로 돌아가는 피해 */
  hurt: { hz?: 1 };
  /** can: 아직 되감을 수 있다 */
  dying: { can: boolean };
  dead: None;
  respawn: None;
  safe: None;
  heal: { why?: 'blank' };
  guard: None;
  shield: None;
  rewStart: None;
  rewEnd: None;
  /** 일시정지로 세상이 멈췄다가 다시 돌아간다 */
  halt: Pt;
  roll: None;
  /** 멈춘 소리를 디뎠다 */
  perch: Pt;
  /** 더블 데크의 도는 쪽이 바뀌었다 */
  swap: { side: 0 | 1 };
  /** 두 덱이 함께 돌아 문이 열렸다 */
  dub: Pt;
  /** 돌아가던 문이 멎어 열렸다 */
  jam: Pt;

  // ---- 녹음 레벨과 드롭
  flow: { v: number };
  dropReady: { k: SongId };
  drop: Pt & { k: SongId };
  dropEnd: { k: SongId };
  wave: Pt & { r: number };
  echo: Pt;

  // ---- 방과 덱
  room: { room: Room; fresh?: boolean };
  deckMenu: None;
  deck: Pt;
  travel: Pt;
  upgrade: Pt & { k: UpgradeId };

  // ---- 주운 것
  ability: Pt & { a: AbilityId };
  log: Pt & { n: number };
  parcel: Pt & { n: number };
  gotTrack: Pt & { k: SongId };
  mod: Pt & { k: ModId };
  cell: Pt;
  spool: Pt;
  scarf: Pt;
  reel: Pt & { n: number };

  // ---- 물건
  /** n: 잇달아 부순 개수 */
  crate: Pt & { n: number };
  stamp: Pt & { n: number };
  kick: Pt;
  /** n: 남은 초 */
  beep: Pt & { n: number };
  boom: Pt;
  rubble: Pt & { w: number; h: number };
  boing: Pt;
  crack: Pt;
  fall: Pt;
  back: Pt;
  press: Pt;
  /** time: 문이 열려 있는 시간 */
  switch: Pt & { time?: number };
  doorClose: Pt;
  breaker: Pt & { k: PowerId; on: number; of: number };
  /** k: 다리가 당겨진 정도 0~1 */
  crank: Pt & { k: number };
  winch: Pt;

  // ---- 적과 싸움
  kill: Pt & { kind: EnemyName };
  codex: { kind: EnemyName; n: number };
  hard: { kind: EnemyName };
  clang: Pt;
  shot: Pt;
  pop: Pt;
  deflect: Pt;
  spawn: Pt;
  lock: None;
  unlock: None;
  screech: Pt;
  flop: Pt;
  growl: Pt;
  puff: Pt;
  clearAir: Pt;
  ooze: Pt;
  splat: Pt;
  ghost: Pt;
  comet: Pt;
  clickOn: Pt;

  // ---- 보스
  miniStart: { k: MiniName };
  miniDead: Pt & { k: MiniName };
  bossHit: Pt;
  /** 맞을 만큼 맞고 몸을 추슬렀다 */
  shut: Pt;
  slam: Pt;
  dropBomb: Pt;
  tock: Pt;
  rec: None;
  /** n: 울리는 스피커 */
  note: { n: number };
  blast: Partial<Pt> & { n?: number };
  cancelOut: Pt;
  bossStart: None;
  charge: None;
  beam: None;
  bossDead: Pt;
}

export type EventName = keyof GameEvents;
export type GameEvent = { [K in EventName]: { type: K } & GameEvents[K] }[EventName];
/** 내용이 없어도 되는 사건은 이름만으로 알린다 */
export type Send = <K extends EventName>(type: K, ...d: None extends GameEvents[K] ? [d?: GameEvents[K]] : [d: GameEvents[K]]) => void;
