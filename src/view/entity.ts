/** 물체 하나를 화면에 올린다. 모델은 종류마다 View 함수 하나이고, 목록은 zones/views.ts와 아래 THINGS에 있다. */
import * as THREE from 'three';
import type { Ent, Palette } from '../engine/types.ts';
import type { Sim } from '../engine/sim.ts';
import { ZONES } from '../zones/index.ts';
import { ENEMY_VIEWS } from '../zones/views.ts';
import { glowSprite } from './parts.ts';
import { bounceView, crateView, tntView } from './props/crates.ts';
import { breakerView, gateView } from './props/gate.ts';
import { abilityView, cellView, logView, modView, scarfView, spoolView, trackView } from './props/items.ts';
import { deckView, doorView, fallView, laserView, moverView, pressView, switchView } from './props/machines.ts';
import { miniView } from '../zones/minis/minis.view.ts';
import { parcelView, rubbleView } from './props/cargo.ts';
import { dripView, hookView, shutterView, strapView } from './props/tapeworks.ts';

export interface ViewCtx {
  e: Ent;
  g: THREE.Group;
  sim: Sim;
  P: Palette;
  /** 물체 자리로 그룹을 옮긴다 */
  at(cx?: number, cy?: number): void;
  got(): boolean;
}
/** 모델을 g에 붙이고, 매 프레임 부를 함수를 돌려준다. */
export type View = (c: ViewCtx) => (t: number, dt: number) => void;

const THINGS: Record<string, View> = {
  crate: crateView,
  tnt: tntView,
  bounce: bounceView,
  bouncepad: bounceView,
  log: logView,
  track: trackView,
  spool: spoolView,
  mod: modView,
  cell: cellView,
  scarf: scarfView,
  ability: abilityView,
  deck: deckView,
  door: doorView,
  switch: switchView,
  laser: laserView,
  press: pressView,
  mover: moverView,
  fall: fallView,
  gate: c => (c.e.need === 'wire' ? shutterView(c) : gateView(c)),
  breaker: breakerView,
  mini: miniView,
  parcel: parcelView,
  rubble: rubbleView,
  hook: hookView,
  strap: strapView,
  drip: dripView,
};

export function makeEnt(e: Ent, sim: Sim): THREE.Group | null {
  const view = THINGS[e.type] ?? ENEMY_VIEWS[e.type];
  if (!view) return null;
  const g = new THREE.Group();
  const up = view({
    e,
    g,
    sim,
    P: ZONES[e.room.zone].palette,
    at: (cx = 0.5, cy = 0) => g.position.set(e.x + cx, e.y + cy, 0),
    got: () => sim.got(e.id),
  });
  if (e.hard && !['crosstalk', 'preecho'].includes(e.type)) {
    const s = glowSprite('#c86aff', 2.4, 0.8);
    s.position.set(0, 0.6, 0.5);
    g.add(s);
  }
  // 보스가 쥐고 있는 물건은 쓰러뜨릴 때까지 보이지 않는다
  const show: typeof up = e.by
    ? (t, dt) => {
        up(t, dt);
        if (sim.hidden(e)) g.visible = false;
      }
    : up;
  g.userData = { up: show, e };
  return g;
}
