import type { SongId } from '../songs/index.ts';
import type { Opts, ThingType } from '../things/index.ts';
import type { ModId } from '../items/mods.ts';
import type { UpgradeId } from '../items/upgrades.ts';
import type { EnemyName } from '../zones/index.ts';
import type { MiniName } from '../zones/minis/index.ts';
import type { Send } from './events.ts';
import type { Sim } from '../game/sim.ts';

export type AbilityId = 'rew' | 'dash' | 'dbl' | 'wire' | 'pause' | 'mag';
/** 문을 막는 조건. 'null'은 보스를 쓰러뜨려야 열린다. */
export type PowerId = 'power1' | 'power2';
export type Need = AbilityId | PowerId | 'null';
/** 콘텐츠의 이름은 저마다의 목록에서 나온다. 목록에 한 줄을 더하면 여기까지 저절로 온다 */
export type { EnemyName, MiniName, ModId, SongId, ThingType };
export type ZoneId = 'dock' | 'server' | 'hub' | 'wet' | 'anechoic' | 'antenna' | 'core';
/** 되감기용 한 프레임 [x, y, vx, vy, face, hp, ground, flow] */
export type Frame = [number, number, number, number, number, number, boolean, number];

export type Rect = [x: number, y: number, w: number, h: number];
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Pt {
  x: number;
  y: number;
}

/** still: 제자리에 선다. x2, y2: 클릭이 오가는 다른 자리(방 기준) */
export interface EnemyOpts {
  still?: 1;
  x2?: number;
  y2?: number;
}
/** 방에 놓는 것 하나: [종류, x, y, 값]. 좌표는 방의 왼쪽 아래 기준이고, 물건마다 적을 수 있는 값은 src/things에 있다 */
export type EntDef =
  | { [K in ThingType]: [type: K, x: number, y: number, ...(object extends Opts<K> ? [opt?: Opts<K>] : [opt: Opts<K>])] }[ThingType]
  | [type: EnemyName, x: number, y: number, opt?: EnemyOpts];
/** [x, y, 개수, dx, dy] */
export type ReelRow = [x: number, y: number, n: number, dx: number, dy: number];

/** 막힌 사람에게만 띄우는 버튼. 그 동작을 한 번이라도 쓰면(until) 다시 나오지 않는다 */
export interface RoomHint {
  show: 'jump' | 'spin' | 'dash' | 'rew' | 'tap';
  until: string;
  /** 이 자리에서 이만큼 머물렀을 때(초) */
  wait: number;
  /** 이 능력을 얻은 뒤에, 이 동작을 써 본 뒤에 */
  abil?: AbilityId;
  after?: string;
  /** 왼쪽에서 이만큼 들어왔을 때, 또는 이 자리들 곁에 있을 때 */
  from?: number;
  at?: [x: number, y: number][];
}
export interface RoomDef {
  id: string;
  name: string;
  /** 셀 단위 크기 */
  size: [w: number, h: number];
  /** 아직 지형만 있는 회색 방 */
  gray?: boolean;
  /** 카메라를 물리는 정도. to를 적으면 왼쪽에서 그만큼까지만. 비우면 방 크기에 맞춘다 */
  zoom?: { k: number; to?: number };
  hint?: RoomHint;
  /** 중력 배율. 바깥은 약하다. */
  gravity?: number;
  solids?: Rect[];
  carve?: Rect[];
  solids2?: Rect[];
  spikesU?: Rect[];
  spikesD?: Rect[];
  oneway?: Rect[];
  convL?: Rect[];
  convR?: Rect[];
  noise?: Rect[];
  windows?: Rect[];
  ents?: EntDef[];
  reels?: ReelRow[];
}

/** 실행 중인 물체가 모두 갖는 것. 종류마다의 값과 상태는 그 종류의 파일에 적고, is(e, 'door')로 확인한 뒤에 쓴다 */
export interface Ent extends Box {
  type: ThingType | EnemyName;
  id: string;
  room: Room;
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  dx: number;
  dy: number;
  dir: number;
  t: number;
  st: number;
  flash: number;
  dead: boolean;
  stomp: boolean;
  hard: boolean;
  fuse: number;
  /** 이 중간보스가 쥐고 있다 */
  by?: MiniName;
  /** 밟으면 언제나 튀어 오른다 */
  bouncy?: boolean;
  /** 밟혀서 눌린 정도 */
  sq?: number;
  // ---- 적이 함께 쓰는 것
  /** 튕겨 나가는 빠르기 */
  kb: number;
  /** 돌진 단계 */
  rush: number;
  /** 대흡인에 붙잡혔다 */
  held: boolean;
  /** 몸이 따로 있는 적의 진짜 자리들 */
  sat: Pt[] | null;
  real: Pt | null;
  still?: 1;
}
/** 상태가 그 파일 안에서만 쓰이고 저마다 다른 것(중간보스의 움직임, 화면 쪽 모델) */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Loose = Ent & { [k: string]: any };

export interface Door {
  to: string;
  side: 'L' | 'R' | 'U' | 'D';
  /** 방 안쪽에 서게 되는 자리 (월드 좌표) */
  at: [number, number];
  need?: Need;
}
export interface Reel extends Pt {
  id: string;
}
export interface Room {
  id: string;
  name: string;
  zone: ZoneId;
  gray: boolean;
  gravity: number;
  zoom?: { k: number; to?: number };
  hint?: RoomHint;
  x: number;
  y: number;
  W: number;
  H: number;
  ents: Ent[];
  reels: Reel[];
  doors: Door[];
  windows: Rect[];
}
export interface World {
  W: number;
  H: number;
  tiles: Uint8Array;
  rooms: Record<string, Room>;
  list: Room[];
  at(x: number, y: number): number;
  roomAt(x: number, y: number): Room | undefined;
}

export interface Input {
  l?: boolean | number;
  r?: boolean | number;
  u?: boolean | number;
  d?: boolean | number;
  jump?: boolean | number;
  jumpP?: boolean | number;
  spinP?: boolean | number;
  dashP?: boolean | number;
  useP?: boolean | number;
  dropP?: boolean | number;
  rew?: boolean | number;
}

export interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  face: number;
  ground: boolean;
  coy: number;
  buf: number;
  dashT: number;
  dashCd: number;
  dashDir: number;
  airDash: boolean;
  djump: boolean;
  spinT: number;
  spinCd: number;
  inNoise: boolean;
  conv: number;
  on: Ent | null;
  oneway: boolean;
  jumping: boolean;
  drop: number;
  /** 목도리가 감긴 캡스턴. 매달려 있는 동안에만 있다 */
  hook: Ent | null;
  /** 지금 풀린 길이와, 감아 들이는 목표 길이 */
  rope: number;
  reel: number;
  /** 방금 놓은 캡스턴에 곧바로 다시 감기지 않게 한다 */
  hookOff: Ent | null;
  hookCd: number;
  /** 그네에서 날아가는 중. 달리기보다 빠른 속도가 땅에 닿을 때까지 남는다 */
  fling: boolean;
  /** 목도리가 젖어 있는 시간. 젖으면 캡스턴에서 미끄러진다 */
  wet: number;
}
export type PlayerState = 'play' | 'cut' | 'rew' | 'dying' | 'dead' | 'hazard';
export interface Player extends Body {
  hp: number;
  tape: number;
  inv: number;
  state: PlayerState;
  st: number;
  safe: [number, number];
  safeT: number;
  /** 아래를 누르고 가만히 있던 시간. 1초가 넘으면 앉는다 */
  sit: number;
}

export interface MoveEnv {
  W: World;
  sol: Ent[];
  plats: Ent[];
  hooks?: (Ent & { len?: number })[];
  abil: Partial<Record<AbilityId, unknown>>;
  mod?: { run: number };
}
export interface MoveHooks {
  ev?: Send;
  stomp?(e: Ent, inp: Input): number;
  head?(e: Ent): void;
  land?(e: Ent): void;
  ram?(e: Ent): void;
}

/** 적 하나의 정의. 규칙과 도감 글을 한곳에 두고, 모델은 같은 이름의 .view.ts에 둔다. */
export interface EnemyDef<S extends object = object> {
  zone: ZoneId;
  size: [number, number];
  /** 밟으면 다치는 적 */
  spiky?: boolean;
  /** 스핀을 튕겨 내는 적 */
  armored?: boolean;
  /** 몸이 제자리와 떨어져 있다 (위성, 유령) */
  split?: true;
  /** 같은 자리의 캡스턴을 막고 있다. 떼어 내야 감을 수 있다 */
  onHook?: true;
  /** 출입구에서 떨어져야 하는 최소 거리. 멀리서 쏘는 적은 더 멀리 둔다. */
  clear?: number;
  text: { name: string; def: string; weak: string[]; desc: string; more: string; need?: number };
  /** true를 돌려주면 공통 충돌 처리(스핀, 밟기, 접촉 피해)를 건너뛴다. */
  step?(c: EnemyCtx<S>): boolean | void;
}
export interface EnemyCtx<S extends object = object> {
  sim: Sim;
  /** S: 이 적만의 상태 */
  e: Ent & S;
  dt: number;
  /** 되감는 중이라 데키에게 영향을 주면 안 된다 */
  ghost: boolean;
  spin: Box | null;
  body: Box;
  walk(speed: number): void;
}

export interface Palette {
  wall: string;
  wall2: string;
  deep: string;
  lip: string;
  lip2: string;
  bg: string;
  bg2: string;
  fog: string;
  amb: string;
  gnd: string;
  acc: string;
  acc2: string;
  key: string;
  sun: number;
  hemi: number;
  spike?: string;
}
/** 곡의 한 층. 무늬(p)는 한 칸이 16분음표이고, 읽는 법은 view/music.ts에 있다 */
export interface SongPart {
  inst: string;
  p: string;
  g?: number;
  oct?: number;
  /** 메아리와 잔향으로 보내는 양 */
  echo?: number;
  wet?: number;
  /** 선율을 이만큼(칸) 늦게 따라 한다 */
  lag?: number;
  /** 음을 조금 틀어 메아리 성부를 두껍게 한다 (센트) */
  det?: number;
  /** 선율 아래로 화음 음을 골라 함께 부른다 */
  harm?: 1;
  /** 이 악기는 mel이 아니라 mel2(대선율)를 맡는다 */
  counter?: 1;
  /** 좌우 위치 -1~1 */
  pan?: number;
  /** 덱이 있는 조용한 방에서도 남는 층 */
  calm?: 1;
}
/** 곡의 한 도막: 화음 이름, 선율 이름, 빼는 층들 */
export interface SongForm {
  c: string;
  m?: string;
  off?: string[];
  /** 처음 한 번만 연주하는 도입부 */
  once?: 1;
  /** 마지막 마디에서 북이 다음 도막을 부른다 */
  fill?: 1;
  /** 조옮김(반음) */
  up?: number;
}
export interface SongScore {
  bpm: number;
  /** 한 마디의 칸 수. 16은 4박자, 12는 왈츠 */
  steps?: number;
  /** 짝수 박을 늦추는 정도 0~0.33 */
  swing?: number;
  /** 잔향의 크기 0~1. 무향 녹음실만 0이다 */
  room: number;
  /** 화음: 마디마다 [베이스, 음, 음, …] */
  ch: Record<string, number[][]>;
  /** 선율: 'E5/4 r/2 …' 음이름/칸 수. 길이는 화음과 같아야 한다 */
  mel: Record<string, string>;
  /** 대선율: 같은 이름의 선율과 함께 나온다 */
  mel2?: Record<string, string>;
  /** 선율을 맡은 악기들 */
  lead: SongPart[];
  parts: Record<string, SongPart>;
  form: SongForm[];
}
export interface ZoneDef {
  id: ZoneId;
  name: string;
  tag: string;
  /** 지도에서 쓰는 색 */
  mapColor: string;
  palette: Palette;
  song: SongScore;
  enemies: Record<string, EnemyDef>;
  rooms: RoomDef[];
}

export interface Save {
  v: number;
  abil: Partial<Record<AbilityId, 1>>;
  cells: number;
  got: Record<string, 1>;
  visited: Record<string, 1>;
  /** 마지막으로 녹음한 덱이 있는 방 */
  deck: string | null;
  time: number;
  deaths: number;
  reels: number;
  bank: number;
  kills: number;
  rewinds: number;
  done: boolean;
  mods: Partial<Record<ModId, 1>>;
  mix: { own: Partial<Record<SongId, 1>>; order: SongId[]; cap: number };
  codex: Record<string, number>;
  seen: Record<string, 1>;
  used: Record<string, 1>;
  skill: Record<string, number>;
  hard: Record<string, 1>;
  scarf: number;
  /** 정비에 쓴 릴. 남은 릴은 reels - spent */
  spent: number;
  /** 정비 단계 */
  up: Partial<Record<UpgradeId, number>>;
  /** 부친 소포 */
  sent: Record<string, 1>;
  /** 앉아서 끝까지 들은 가슴속 녹음 */
  heard: number;
}
export interface Shot extends Pt {
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  life: number;
  ref?: number;
  /** 소리로 된 탄. 멈추면 딛고 설 수 있다 */
  crest?: Ent;
}
