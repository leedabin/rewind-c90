/**
 * 방에 놓이는 물건 하나의 정의. 크기, 저장에 남는 이름, 방에서 적는 값, 움직임을 파일 하나에 모은다.
 * 적은 zones/<구역>/enemies에, 중간보스는 zones/minis에 있다. 새 물건을 더하는 법은 docs/ADDING.md에 있다.
 */
import type { Sim } from '../engine/sim.ts';
import type { Box, Ent, Input, Room } from '../engine/types.ts';
import type { Of, ThingType } from './index.ts';

/** 무엇에 맞았는지. blast: 베이스 드롭, boom: 배터리 폭발, echo: 뒤늦게 울리는 스핀, head: 아래에서 들이받기, ram: 대시 */
export type Blow = 'blast' | 'boom' | 'echo' | 'head' | 'ram';

export interface ThingCtx<E = Ent> {
  sim: Sim;
  e: E;
  r: Room;
  dt: number;
  inp: Input;
  body: Box;
  spin: Box | null;
  /** 되감는 중이라 데키에게 영향을 주면 안 된다 */
  ghost: boolean;
}
type None = Record<never, never>;

/** O: 방 정의(rooms.ts)에서 적는 값, S: 도는 동안의 상태 */
export interface ThingDef<O extends object = None, S extends object = None> {
  /** 판정 크기. 방에서 직접 적는 물건은 비운다 */
  size?: [w: number, h: number];
  /** 저장에 남는 이름. 비우면 방과 자리가 이름이 된다. 한번 정하면 바꾸지 않는다 */
  id?(o: O, room: string): string;
  /** 자리 말고도 방 기준으로 적은 좌표가 있으면 세계 좌표로 옮긴다 */
  place?(e: Ent & O, r: Room): void;

  /** 판이 시작되거나 제자리로 돌아갈 때 */
  init?(sim: Sim, e: Ent & O & S): void;
  /** 방에 다시 들어오면 제자리에서 처음부터 시작한다 */
  resets?: true;
  /** 방에 다시 들어올 때 따로 할 일 */
  enter?(sim: Sim, e: Ent & O & S): void;
  /** 데키보다 먼저 움직인다. 발판이 데키를 싣고 간다 */
  carry?(sim: Sim, e: Ent & O & S, dt: number): void;
  step?(c: ThingCtx<Ent & O & S>): void;

  /** 지금 몸을 막는지 */
  solid?(sim: Sim, e: Ent & O & S): boolean;
  /** 지금 위에 설 수 있는 발판인지. 아래에서는 뚫고 올라온다 */
  plat?(e: Ent & O & S): boolean;
  /** 이 안에서는 안전한 자리를 기억하지 않는다 */
  danger?(e: Ent & O & S): Box;
  /** 위에서 밟았을 때. 튀어 오르는 빠르기를 돌려준다 */
  stomp?(sim: Sim, e: Ent & O & S, inp: Input): number;
  /** 발판에 내려섰을 때 */
  land?(sim: Sim, e: Ent & O & S): void;
  struck?(sim: Sim, e: Ent & O & S, by: Blow): void;

  /** 주워서 간직하는 물건. 닿으면 부른다 */
  take?(sim: Sim, e: Ent & O & S): void;
  /** 세계 검사(npm run world)가 다루는 법. goal: 닿을 수 있어야 한다, soft: 길을 바꾸지 않으므로 지형으로 치지 않는다 */
  check?: 'goal' | 'soft';
}

export const is = <K extends ThingType>(e: Ent, k: K): e is Of<K> => e.type === k;
/** 방 안의 그 물건 전부 */
export const all = <K extends ThingType>(r: Room, k: K) => r.ents.filter((e): e is Of<K> => e.type === k);
/** 방 안의 그 물건 하나. 조건을 더 붙일 수 있다 */
export const one = <K extends ThingType>(r: Room, k: K, want: (e: Of<K>) => unknown = () => true) =>
  r.ents.find((e): e is Of<K> => is(e, k) && !!want(e));
