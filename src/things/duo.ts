import type { ThingDef } from './thing.ts';

/** 어느 덱의 것인가. 0이면 A, 1이면 B */
export type Deck = 0 | 1;
export const DUO_H = 0.5;

/**
 * 더블 데크는 한 번에 한쪽만 돈다. 데키가 발을 구를 때마다(점프, 공중 점프) 도는 쪽이 바뀌고, 도는 쪽의 발판만 딛을 수 있다.
 * 한 번 뛰면 다른 덱으로, 두 번 뛰면 같은 덱으로 돌아온다. 걷거나 돌진하거나 떨어지는 동안에는 바뀌지 않는다.
 * 방에 적는 y는 디디는 높이
 */
export const duo: ThingDef<{ w: number; k: Deck }, { on: boolean }> = {
  place(e) {
    e.y -= DUO_H;
    e.h = DUO_H;
  },
  init(sim, e) {
    e.on = e.k === sim.side;
  },
  carry(sim, e) {
    e.on = e.k === sim.side;
  },
  plat: e => e.on,
};
