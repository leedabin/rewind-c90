import type { Ent } from '../engine/types.ts';
import type { ThingDef } from './thing.ts';

/** 소리가 흘러가는 길. 방 기준 끝자리, 마루 사이의 거리, 빠르기, 마루의 너비 */
export interface Lane {
  x2: number;
  y2: number;
  gap?: number;
  v?: number;
  cw?: number;
}
const LANE = { gap: 4, v: 5, cw: 2.4 };
export const CREST_H = 0.4;

/** 소리의 마루 하나. y는 디디는 높이 */
export const crestAt = (id: string, x: number, y: number, w: number) =>
  ({ type: 'crest', id, x: x - w / 2, y: y - CREST_H, w, h: CREST_H, dx: 0, dy: 0 }) as unknown as Ent;
export const isCrest = (e: Ent) => (e.type as string) === 'crest';
export const laneOf = (e: Ent & Lane) => {
  const len = Math.hypot(e.x2 - e.x, e.y2 - e.y);
  return {
    ...LANE,
    ...(e.gap && { gap: e.gap }),
    ...(e.v && { v: e.v }),
    ...(e.cw && { cw: e.cw }),
    len,
    ux: (e.x2 - e.x) / len,
    uy: (e.y2 - e.y) / len,
  };
};

/** 확성기. 소리의 마루를 쉬지 않고 흘려보낸다. 소리는 몸을 지나가지만, 멈추면 그 자리에 굳는다 */
export const horn: ThingDef<Lane, { cr: Ent[] }> = {
  place(e, r) {
    e.x2 += r.x;
    e.y2 += r.y;
  },
  init(sim, e) {
    const { len, gap, cw } = laneOf(e);
    e.cr = Array.from({ length: Math.ceil(len / gap) }, (_, i) => crestAt(`${e.id}~${i}`, e.x, e.y, cw));
    horn.carry!(sim, e, 0);
  },
  carry(sim, e) {
    const { len, gap, v, cw, ux, uy } = laneOf(e);
    e.cr.forEach((c, i) => {
      const s = (sim.t * v + i * gap) % (e.cr.length * gap);
      c.dead = s > len;
      c.x = e.x + ux * s - cw / 2;
      c.y = e.y + uy * s - CREST_H;
    });
  },
  crests: (_, e) => e.cr.filter(c => !c.dead),
};
