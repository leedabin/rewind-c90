/** 물체 하나를 화면에 올린다. 모델은 종류마다 View 함수 하나이고, 목록은 zones/views.ts와 아래 THINGS에 있다. */
import * as THREE from 'three';
import type { EnemyName, Ent, Loose, Palette } from '../engine/types.ts';
import type { Of, ThingType } from '../things/index.ts';
import { bossView } from '../zones/core/boss.view.ts';
import type { Sim } from '../game/sim.ts';
import { ENEMIES, ZONES } from '../zones/index.ts';
import { ENEMY_VIEWS, MINI_VIEWS } from '../zones/views.ts';
import { glowSprite } from './parts.ts';
import { bounceView, crateView, tntView } from './props/crates.ts';
import { breakerView, gateView } from './props/gate.ts';
import { abilityView, cellView, logView, modView, scarfView, spoolView, trackView } from './props/items.ts';
import { deckView, doorView, fallView, laserView, moverView, pressView, switchView } from './props/machines.ts';
import { parcelView, rubbleView } from './props/cargo.ts';
import { dripView, dubView, duoView, hookView, hornView, shutterView, strapView, whirlView } from './props/tapeworks.ts';

export interface ViewCtx<E extends Ent = Loose> {
  e: E;
  g: THREE.Group;
  sim: Sim;
  P: Palette;
  /** 물체 자리로 그룹을 옮긴다 */
  at(cx?: number, cy?: number): void;
  got(): boolean;
}
/** 모델을 g에 붙이고, 매 프레임 부를 함수를 돌려준다. */
export type View<E extends Ent = Loose> = (c: ViewCtx<E>) => (t: number, dt: number) => void;

/** 물건마다의 모델. 눈에 보이지 않는 것은 null로 적는다. 물건을 더하고 여기를 빠뜨리면 빌드가 알려 준다 */
const PICTURES: { [K in ThingType]: View<Of<K>> | null } = {
  start: null,
  arena: null,
  boss: bossView,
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
  duo: duoView,
  gate: c => (c.e.need === 'wire' ? shutterView(c) : c.e.need === 'pause' ? whirlView(c) : c.e.need === 'dbl' ? dubView(c) : gateView(c)),
  breaker: breakerView,
  mini: c => MINI_VIEWS[c.e.k](c),
  parcel: parcelView,
  rubble: rubbleView,
  hook: hookView,
  horn: hornView,
  strap: strapView,
  drip: dripView,
};

export function makeEnt(e: Ent, sim: Sim): THREE.Group | null {
  const view = (PICTURES[e.type as ThingType] ?? ENEMY_VIEWS[e.type as EnemyName]) as View | undefined;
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
  if (e.hard && !ENEMIES[e.type].split) {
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
