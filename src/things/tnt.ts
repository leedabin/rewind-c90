import { FLOW, K, T } from '../engine/constants.ts';
import { clamp, hit } from '../engine/physics.ts';
import { blastMini } from '../zones/minis/rules.ts';
import type { Sim } from '../game/sim.ts';
import type { Ent } from '../engine/types.ts';
import { ENEMIES } from '../zones/index.ts';
import { hitBoss } from '../zones/core/boss.ts';
import { breakCrate, settle } from './crate.ts';
import { crush } from './rubble.ts';
import { all, is } from '../engine/find.ts';
import type { ThingDef } from './thing.ts';

/** kv: 굴러가는 빠르기. fuse(남은 초)는 모든 물체가 함께 쓴다 */
interface State {
  kv: number;
}
type Tnt = Ent & State;

function arm(sim: Sim, c: Tnt) {
  if (c.fuse || c.dead) return;
  c.fuse = 3;
  sim.ev('beep', { x: c.x, y: c.y, n: 3 });
}
/** 스핀으로 친 폭발 상자는 불이 붙은 채 굴러간다. 적이나 금 간 벽 쪽으로 차 보낸다 */
function kick(sim: Sim, c: Tnt) {
  c.fuse = c.fuse > 0 ? Math.min(c.fuse, 1.5) : 1.5;
  c.kv = sim.p.face * 13;
  c.flash = 0.4;
  sim.addFlow(FLOW.dash, 'kick');
  sim.save.used.kick = 1;
  sim.ev('kick', { x: c.x + 0.5, y: c.y + 0.5 });
}
function roll(sim: Sim, c: Tnt, dt: number) {
  const nx = c.x + c.kv * dt,
    fx = c.kv > 0 ? nx + 1 : nx,
    box = { x: nx + 0.05, y: c.y + 0.1, w: 0.9, h: 0.8 };
  for (const q of all(c.room, 'crate')) if (!sim.got(q.id) && hit(box, q)) breakCrate(sim, q);
  if (sim.foes().some(q => hit(box, q))) return explode(sim, c);
  const t = sim.W.at(fx, c.y + 0.4),
    wall = t !== T.AIR && t !== T.ONEWAY && t !== T.NOISE;
  if (wall || sim.solids(c.room).some(q => q !== c && !is(q, 'crate') && hit(box, q))) {
    c.kv = 0;
    sim.ev('land', { v: 7 });
    return;
  }
  c.x = nx;
  if (!c.vy) c.kv *= 1 - 1.4 * dt;
}
function explode(sim: Sim, c: Tnt) {
  if (c.dead) return;
  c.dead = true;
  c.fuse = 0;
  const x = c.x + 0.5,
    y = c.y + 0.5,
    p = sim.p;
  sim.ev('boom', { x, y });
  for (const e of [...sim.room.ents, ...sim.live]) {
    if (e === c || e.dead || sim.got(e.id) || Math.hypot(e.x + (e.w || 1) / 2 - x, e.y + (e.h || 1) / 2 - y) > 2.7) continue;
    if (ENEMIES[e.type]) sim.kill(e);
    else sim.strike(e, 'boom');
  }
  for (const e of all(sim.room, 'rubble'))
    if (!sim.got(e.id) && Math.hypot(x - clamp(x, e.x, e.x + e.w), y - clamp(y, e.y, e.y + e.h)) < 2.6) crush(sim, e);
  if (Math.hypot(p.x - x, p.y + 0.6 - y) < 2.4) sim.hurt(x);
  blastMini(sim, x, y, 2.9, 3, 1.3);
  if (sim.inBossFight && Math.hypot(sim.boss.x - x, sim.boss.y - y) < 4) hitBoss(sim, 2);
}

/** 폭발 상자(배터리) */
export const tnt: ThingDef<object, State> = {
  size: [1, 1],
  check: 'soft',
  resets: true,
  init(_, e) {
    e.kv = 0;
  },
  solid: () => true,
  step({ sim, e, r, dt, spin }) {
    settle(sim, e, r, dt);
    if (spin && hit(spin, e) && e.flash <= 0) kick(sim, e);
    if (e.kv) roll(sim, e, dt);
    if (e.dead || e.fuse <= 0) return;
    const was = Math.ceil(e.fuse);
    e.fuse -= dt;
    if (e.fuse <= 0) explode(sim, e);
    else if (Math.ceil(e.fuse) !== was) sim.ev('beep', { x: e.x, y: e.y, n: Math.ceil(e.fuse) });
  },
  stomp(sim, e, inp) {
    arm(sim, e);
    return inp.jump ? K.stompHi : K.stomp;
  },
  struck(sim, e, by) {
    if (by === 'boom')
      e.fuse = Math.min(e.fuse || 9, 0.12); // 옆에서 터지면 곧바로 따라 터진다
    else if (by !== 'ram') arm(sim, e);
  },
};
