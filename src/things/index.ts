/** 물건 목록. 새 물건은 파일 하나와 이 목록의 한 줄, 그리고 모델(view/entity.ts)로 끝난다. */
import type { Ent } from '../engine/types.ts';
import type { MiniName } from '../zones/minis/index.ts';
import { ability } from './ability.ts';
import { arena } from './arena.ts';
import { boss } from './boss.ts';
import { bounce, bouncepad } from './bounce.ts';
import { breaker } from './breaker.ts';
import { crate } from './crate.ts';
import { deck } from './deck.ts';
import { door } from './door.ts';
import { drip } from './drip.ts';
import { duo } from './duo.ts';
import { fall } from './fall.ts';
import { gate } from './gate.ts';
import { hook } from './hook.ts';
import { cell, log, mod, parcel, scarf, spool, track } from './items.ts';
import { horn } from './horn.ts';
import { laser } from './laser.ts';
import { mini } from './mini.ts';
import { mover } from './mover.ts';
import { press } from './press.ts';
import { rubble } from './rubble.ts';
import { start } from './start.ts';
import { strap } from './strap.ts';
import { switcher } from './switch.ts';
import type { ThingDef } from './thing.ts';
import { tnt } from './tnt.ts';

export const THINGS = {
  // 길
  start,
  deck,
  mover,
  fall,
  duo,
  strap,
  hook,
  horn,
  bounce,
  bouncepad,
  // 문과 장치
  door,
  switch: switcher,
  gate,
  breaker,
  // 함정
  laser,
  press,
  drip,
  // 부수는 것
  crate,
  tnt,
  rubble,
  // 간직하는 것
  ability,
  log,
  track,
  mod,
  cell,
  spool,
  scarf,
  parcel,
  // 싸움터
  arena,
  mini,
  boss,
};

export type ThingType = keyof typeof THINGS;
type Parts<K extends ThingType> = (typeof THINGS)[K] extends ThingDef<infer O, infer S> ? [O, S] : never;
/** 방 정의에서 적을 수 있는 값. by: 이 중간보스를 쓰러뜨려야 나타난다 */
export type Opts<K extends ThingType> = Parts<K>[0] & { by?: MiniName };
/** 돌고 있는 물건 */
export type Of<K extends ThingType> = Ent & { type: K } & Parts<K>[0] & Parts<K>[1];

/** 물건의 정의. 적이면 없다 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const thingOf = (type: string): ThingDef<any, any> | undefined => (THINGS as Record<string, ThingDef<any, any>>)[type];
