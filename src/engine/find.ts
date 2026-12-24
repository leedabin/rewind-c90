/** 방 안에서 종류를 확인하고 찾는 법. 확인하고 나면 그 종류의 값을 타입으로 쓸 수 있다 */
import type { Of, ThingType } from '../things/index.ts';
import type { Ent, Room } from './types.ts';

export const is = <K extends ThingType>(e: Ent, k: K): e is Of<K> => e.type === k;
/** 방 안의 그 물건 전부 */
export const all = <K extends ThingType>(r: Room, k: K) => r.ents.filter((e): e is Of<K> => e.type === k);
/** 방 안의 그 물건 하나. 조건을 더 붙일 수 있다 */
export const one = <K extends ThingType>(r: Room, k: K, want: (e: Of<K>) => unknown = () => true) =>
  r.ents.find((e): e is Of<K> => is(e, k) && !!want(e));
