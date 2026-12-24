/**
 * 게임 규칙 전체. 화면이나 소리를 전혀 모르며, 일어난 일은 events로 내보낸다.
 * 적과 보스의 행동은 zones/<구역>에 있고, 여기서는 불러서 돌리기만 한다.
 */
import { SONGS } from '../items/songs.ts';
import { ENEMIES } from '../zones/index.ts';
import { hitBoss, resetBoss, stepBoss } from '../zones/core/boss.ts';
import { UPGRADES } from '../items/upgrades.ts';
import { buildWorld } from '../world/build.ts';
import { POWER } from '../world/map.ts';
import { FLOW, K, MASTERY, PH, T } from './constants.ts';
import {
  bodyBox,
  clamp,
  hazardTile,
  hit,
  laserOn,
  letGo,
  moverPos,
  movePlayer,
  newBody,
  overlapEnts,
  overlapTiles,
  pressBox,
  pressY,
} from './physics.ts';
import { blastMini, hitMini, resetMini, startMini, stepMini } from './mini.ts';
import { newSave } from './save.ts';
import type { AbilityId, Box, Ent, GameEvent, Input, MoveHooks, Need, Player, Room, Save, Shot, SongId, World } from './types.ts';

/** [x, y, vx, vy, face, hp, ground, flow] */
type Frame = [number, number, number, number, number, number, boolean, number];
export interface ActiveDrop {
  k: SongId;
  t: number;
  dur: number;
  n: number;
  path?: Frame[];
  hit?: Set<Ent>;
}

const SIZE: Record<string, [number, number]> = { crate: [1, 1], tnt: [1, 1], bounce: [1, 1], bouncepad: [1, 1] };
const STOMPABLE = ['crate', 'tnt', 'bounce', 'bouncepad'];
const ITEMS = new Set(['log', 'cell', 'track', 'spool', 'mod', 'scarf', 'parcel']);
const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(ax - bx, ay - by);

export class Sim {
  W: World = buildWorld();
  save: Save;
  p!: Player;
  room!: Room;
  boss!: Ent;
  t = 0;
  events: GameEvent[] = [];
  shots: Shot[] = [];
  /** 전투방에서 불려 나온 적 */
  live: Ent[] = [];
  hist: Frame[] = [];
  totals = { crates: 0, reels: 0, logs: 0, cells: 0, rooms: 0, parcels: 0 };
  /** 이번 녹음 뒤로 처치한 적. 다시 녹음하거나 쓰러질 때까지 돌아오지 않는다 */
  slain = new Set<string>();
  /** 상자를 잇달아 부순 횟수 */
  combo = 0;
  private comboT = 0;

  /** 녹음 레벨 0~100 */
  flow = 0;
  drop: ActiveDrop | null = null;
  shield = false;
  shieldT = 0;
  hint: string | null = null;
  jumpHeld: boolean | number | undefined = false;

  rewBack = 0;
  rewMax = 0;
  private rewT = 0;
  private rewAcc = 0;
  private rewReady = true;
  private lastFlow = '';
  private hintK: string | null = null;
  private hintT = 0;
  private echoes: { t: number; x: number; y: number }[] = [];
  private start: [number, number] = [0, 0];

  constructor(save?: Save | null) {
    this.save = save ?? newSave();
    for (const r of this.W.list) {
      this.totals.rooms++;
      this.totals.reels += r.reels.length;
      for (const e of r.ents) {
        this.initEnt(e, r);
        if (e.type === 'start') this.start = [e.x, e.y];
        if (e.type === 'crate') this.totals.crates++;
        if (e.type === 'log') this.totals.logs++;
        if (e.type === 'cell') this.totals.cells++;
        if (e.type === 'parcel') this.totals.parcels++;
      }
    }
    this.respawn(true);
  }

  // ---------------------------------------------------------------- 상태 조회
  ev(type: string, d: object = {}) {
    this.events.push({ type, ...d });
  }
  get abil() {
    return this.save.abil;
  }
  get maxHp() {
    return this.save.cells;
  }
  got(id: string) {
    return !!this.save.got[id];
  }
  histMax() {
    return K.hist + this.save.scarf * 60;
  }
  /** 중간보스가 쥐고 있는 물건. 쓰러뜨려야 나타난다 */
  hidden(e: Ent) {
    return !!e.by && !this.got('mini:' + e.by);
  }
  count(type: string) {
    let n = 0;
    for (const r of this.W.list) for (const e of r.ents) if (e.type === type && this.got(e.id)) n++;
    return n;
  }
  /** 문이 열렸는지. 와이어 셔터는 능력이 있어도 직접 감아올려야 열린다 */
  gateOpen(e: Ent) {
    return e.need === 'wire' ? this.got('open:' + e.pair) : this.passes(e.need);
  }
  passes(need: Need) {
    if (need === 'null') return this.save.done;
    if (need === 'power1' || need === 'power2') return !!this.abil[POWER[need].had] || POWER[need].on.every(r => this.got('breaker:' + r));
    return !!this.abil[need];
  }
  /** 지금 싸우고 있는 중간보스 */
  get mini(): Ent | null {
    return this.room.ents.find(e => e.type === 'mini' && e.on && !e.dead) ?? null;
  }
  get fighting() {
    return this.inBossFight || !!this.mini;
  }
  /** 쓸 수 있는 릴 */
  get purse() {
    return this.save.reels - this.save.spent;
  }
  /** 상자를 전부 부순 방의 수 */
  get stamps() {
    return Object.keys(this.save.got).filter(k => k.startsWith('stamp:')).length;
  }
  get deck() {
    return this.room.ents.find(e => e.type === 'deck' && e.near) ?? null;
  }
  get inBossFight() {
    return this.room === this.boss.room && this.boss.on;
  }

  // ---------------------------------------------------------------- 믹스테이프
  has(k: SongId) {
    return !!this.save.mods.mixer && this.save.mix.order.includes(k);
  }
  get title(): SongId | null {
    return this.save.mods.mixer ? (this.save.mix.order[0] ?? null) : null;
  }
  dropping(k: SongId) {
    return this.drop?.k === k;
  }
  mixLen() {
    return this.save.mix.order.reduce((n, k) => n + SONGS[k].len, 0);
  }
  mixToggle(k: SongId): 'in' | 'out' | 'full' {
    const m = this.save.mix,
      i = m.order.indexOf(k);
    if (i >= 0) {
      m.order.splice(i, 1);
      return 'out';
    }
    if (this.mixLen() + SONGS[k].len > m.cap) return 'full';
    m.order.push(k);
    return 'in';
  }
  mixTitle(k: SongId) {
    const m = this.save.mix,
      i = m.order.indexOf(k);
    if (i > 0) {
      m.order.splice(i, 1);
      m.order.unshift(k);
    }
  }
  spinR() {
    return this.has('bass') ? 1.25 : 1;
  }

  addFlow(n: number, why: string) {
    if (this.drop) return; // 터뜨리는 동안에는 차지 않는다
    if (this.lastFlow === why) n *= FLOW.repeat;
    this.lastFlow = why;
    const lv = this.flowLv(),
      was = this.flow;
    this.flow = Math.min(100, this.flow + n);
    if (this.flowLv() > lv) this.ev('flow', { v: this.flowLv() });
    if (was < 100 && this.flow >= 100 && this.title) this.ev('dropReady', { k: this.title });
  }
  flowLv() {
    return Math.floor(this.flow / 25);
  }
  get dropReady() {
    return !!this.title && this.flow >= 100 && !this.drop;
  }

  /** 타이틀곡을 터뜨린다. 시점은 온전히 플레이어의 선택이다. */
  startDrop() {
    const k = this.title;
    if (!k || !this.dropReady) return;
    const p = this.p;
    this.save.used.drop = 1;
    this.drop = { k, t: 0, dur: SONGS[k].dur, n: 0 };
    if (k === 'echo') this.drop = { ...this.drop, path: this.hist.slice(-K.hist), hit: new Set(), dur: 2.2 };
    this.flow = 0;
    for (const h of this.hist) h[7] = 0; // 되감아서 다시 채우지는 못한다
    if (k === 'blank') {
      p.tape = 100;
      if (p.hp < this.maxHp) {
        p.hp++;
        this.ev('heal', { why: 'blank' });
      }
      p.inv = Math.max(p.inv, 1.5);
    }
    this.ev('drop', { k, x: p.x, y: p.y + 0.6 });
  }
  private stepDrop(dt: number) {
    const d = this.drop,
      p = this.p;
    if (!d) return;
    d.t += dt;
    if (d.k === 'up') {
      p.inv = Math.max(p.inv, 0.1);
      const b = { x: p.x - 0.8, y: p.y, w: 1.6, h: PH };
      for (const e of this.room.ents) if (e.type === 'crate' && !this.got(e.id) && hit(b, e)) this.breakCrate(e);
    }
    if (d.k === 'bass' && d.n < 3 && d.t >= d.n * 0.32) {
      d.n++;
      const r = 4.5 + d.n * 1.6;
      this.ev('wave', { x: p.x, y: p.y + 0.6, r });
      this.blast(p.x, p.y + 0.6, r, 2);
    }
    if (d.k === 'magnet') {
      for (const e of this.foes()) if (dist(e.x + e.w / 2, e.y + e.h / 2, p.x, p.y + 0.6) < 11) e.held = true;
      for (const s of this.shots) if (!s.ref && dist(s.x, s.y, p.x, p.y) < 11) s.life = 0;
      if (d.t >= d.dur)
        for (const e of this.foes())
          if (e.held) {
            e.held = false;
            this.kill(e);
            this.gain(3, e.x, e.y);
          }
    }
    if (d.k === 'echo' && d.path?.length) {
      const h = d.path[Math.min(d.path.length - 1, Math.floor((d.t / d.dur) * d.path.length))];
      const b = { x: h[0] - 1.6, y: h[1] - 0.4, w: 3.2, h: 2.1 };
      for (const e of [...this.foes(), ...this.room.ents.filter(q => q.type === 'crate' && !this.got(q.id))])
        if (!d.hit!.has(e) && this.touches(e, b)) {
          d.hit!.add(e);
          if (e.type === 'crate') this.breakCrate(e);
          else this.kill(e);
        }
      if (this.inBossFight && hit(b, this.bossBox())) hitBoss(this, 1);
      if (this.mini && this.mini.flash <= 0) blastMini(this, h[0], h[1] + 0.6, 1.4, 1);
    }
    if (d.t >= d.dur) {
      this.drop = null;
      this.ev('dropEnd', { k: d.k });
    }
  }
  /** 살아 있는 적 전부 */
  foes() {
    return [...this.room.ents, ...this.live].filter(e => ENEMIES[e.type] && !e.dead);
  }
  private touches(e: Ent, b: Box) {
    const at: { x: number; y: number }[] | null = e.sat ?? (e.real ? [e.real] : null);
    return at ? at.some(q => hit(b, { x: q.x - 0.45, y: q.y - 0.45, w: 0.9, h: 0.9 })) : hit(b, e);
  }
  bossBox(): Box {
    return { x: this.boss.x - 1.7, y: this.boss.y - 1.5, w: 3.4, h: 3 };
  }
  private blast(x: number, y: number, r: number, bossDmg: number) {
    for (const e of this.foes()) if (dist(e.x + e.w / 2, e.y + e.h / 2, x, y) < r + 0.5) this.kill(e);
    for (const e of this.room.ents) {
      if (this.got(e.id) || e.dead || dist(e.x + 0.5, e.y + 0.5, x, y) > r) continue;
      if (e.type === 'crate') this.breakCrate(e);
      else if (e.type === 'tnt') this.arm(e);
    }
    if (this.inBossFight && dist(this.boss.x, this.boss.y, x, y) < r + 2) hitBoss(this, bossDmg);
    blastMini(this, x, y, r, bossDmg);
  }
  private stepPassives(dt: number) {
    if (this.has('cancel')) {
      if (!this.shield && (this.shieldT += dt) >= 14) {
        this.shield = true;
        this.ev('shield');
      }
    } else {
      this.shield = false;
      this.shieldT = 0;
    }
    for (const q of this.echoes) if ((q.t -= dt) <= 0) this.echoHit(q);
    this.echoes = this.echoes.filter(q => q.t > 0);
  }
  private guard() {
    if (!this.shield) return false;
    this.shield = false;
    this.shieldT = 0;
    this.p.inv = 1;
    this.ev('guard');
    return true;
  }
  private echoHit(q: { x: number; y: number }) {
    this.ev('echo', { x: q.x, y: q.y + 0.6 });
    const r = 1.5 * this.spinR(),
      b = { x: q.x - r, y: q.y - 0.1, w: r * 2, h: 1.5 };
    for (const e of [...this.room.ents, ...this.live]) {
      if (e.dead || (e.stomp && this.got(e.id)) || !e.w || !this.touches(e, b)) continue;
      if (e.type === 'crate') this.breakCrate(e);
      else if (e.type === 'tnt') this.arm(e);
      else if (ENEMIES[e.type] && !ENEMIES[e.type].armored) this.kill(e);
    }
    if (this.inBossFight && this.boss.mode === 'slam' && this.boss.k && hit(b, this.bossBox())) hitBoss(this, 1);
    const m = this.mini;
    if (m?.parts.some((k: Box & { open?: boolean }) => k.open && hit(b, k))) hitMini(this, m, 1);
  }

  // ---------------------------------------------------------------- 방과 부활
  initEnt(e: Ent, r: Room) {
    e.room = r;
    const s = SIZE[e.type] ?? ENEMIES[e.type]?.size;
    if (s) {
      e.w = s[0];
      e.h = s[1];
    }
    e.x0 ??= e.x;
    e.y0 ??= e.y;
    Object.assign(e, {
      t: 0,
      dead: false,
      vx: 0,
      vy: 0,
      dx: 0,
      dy: 0,
      dir: -1,
      st: 0,
      flash: 0,
      fuse: 0,
      kv: 0,
      sat: null,
      real: null,
      g: null,
      held: false,
      kb: 0,
      rush: 0,
    });
    if (e.type === 'fall') {
      e.h = 0.5;
      e.state = 0;
    }
    if (e.type === 'mover') e.h = 0.5;
    if (e.type === 'strap') {
      e.h = 0.3;
      e.k = e.hold = 0;
    }
    if (e.type === 'door') {
      e.openT = 0;
      e.k = e.open ? 1 : 0;
      e.closed = !e.open;
    }
    e.hard = !!ENEMIES[e.type] && (this.save.skill[e.type] ?? 0) >= MASTERY;
    e.stomp = STOMPABLE.includes(e.type);
    if (e.type === 'strap' && this.p) this.stepStrap(e, 0);
    if (e.type === 'boss') this.boss = e;
  }
  resetRoom(r: Room) {
    for (const e of r.ents) {
      if (e.type === 'mini') resetMini(this, e);
      if (ENEMIES[e.type] || e.type === 'tnt' || e.type === 'fall' || e.type === 'strap') {
        e.x = e.x0;
        e.y = e.y0;
        this.initEnt(e, r);
        if (ENEMIES[e.type] && this.slain.has(e.id)) e.dead = true;
      }
      if (e.type === 'switch') e.t = 0;
      if (e.type === 'arena') {
        e.on = false;
        e.wave = -1;
        e.mobs = [];
      }
      if (e.type === 'door' && !r.ents.some(q => q.type === 'mini' && q.k === e.key)) {
        e.closed = !e.open;
        e.openT = 0;
      }
    }
    this.shots = [];
    this.live = [];
  }
  private enterRoom(r: Room) {
    this.room = r;
    this.resetRoom(r);
    if (this.drop) for (const e of this.foes()) e.held = false;
    const fresh = !this.save.visited[r.id];
    this.save.visited[r.id] = 1;
    this.ev('room', { room: r, fresh });
    const h = r.ents.find(e => e.hard && !e.dead && !this.save.hard[e.type]);
    if (h) {
      this.save.hard[h.type] = 1;
      this.ev('hard', { kind: h.type });
    }
  }
  respawn(first = false) {
    const d = this.save.deck ? this.W.rooms[this.save.deck]?.ents.find(e => e.type === 'deck') : null;
    const [x, y] = d ? [d.x + 1, d.y] : this.start;
    this.slain.clear();
    this.p = { ...newBody(x, y), hp: this.maxHp, tape: 100, inv: 1, state: 'play', st: 0, safe: [x, y], safeT: 0, sit: 0 };
    this.hist = [];
    this.shots = [];
    this.flow = 0;
    this.drop = null;
    this.shield = this.has('cancel');
    this.room = this.W.roomAt(x, y + 0.5)!;
    this.resetRoom(this.room);
    resetBoss(this);
    this.save.visited[this.room.id] = 1;
    if (!first) this.ev('respawn');
    this.ev('room', { room: this.room });
  }
  /** 녹음: 체력이 차고 여기서 다시 시작한다. 처치한 적은 모두 돌아온다 */
  record() {
    const e = this.deck,
      p = this.p;
    if (!e || this.fighting) return false;
    this.save.deck = this.room.id;
    this.slain.clear();
    for (const q of this.W.list) this.resetRoom(q);
    e.near = true;
    Object.assign(p, { state: 'cut', st: 0.9, vx: 0, tape: 100, hp: this.maxHp });
    this.save.seen['deck:' + this.room.id] = 1;
    this.ev('deck', { x: e.x + 1, y: e.y + 1 });
    return true;
  }
  /** 가 본 덱 */
  get decks() {
    return this.W.list.filter(r => this.save.visited[r.id] && r.ents.some(e => e.type === 'deck'));
  }
  /** 다른 덱으로 옮겨 가서 바로 녹음한다 */
  travel(id: string) {
    const r = this.W.rooms[id],
      d = r?.ents.find(e => e.type === 'deck');
    if (!d || !this.save.mods.travel || !this.deck || r === this.room || this.fighting) return false;
    Object.assign(this.p, { x: d.x + 1, y: d.y, vx: 0, vy: 0, safe: [d.x + 1, d.y], on: null, hook: null, sit: 0 });
    this.hist = [];
    this.enterRoom(r);
    d.near = true;
    this.ev('travel', { x: d.x + 1, y: d.y + 1 });
    return this.record();
  }
  /** 정비: 모은 릴을 쓴다 */
  canBuy(k: keyof typeof UPGRADES): 'ok' | 'max' | 'reels' | 'stamps' {
    const n = this.save.up[k] ?? 0,
      u = UPGRADES[k].steps[n];
    if (u && this.gift(k)) return 'ok';
    return !u ? 'max' : this.stamps < u.stamps ? 'stamps' : this.purse < u.cost ? 'reels' : 'ok';
  }
  /** 정비사가 내주는 첫 부품. 가벼운 것 둘 가운데 하나를 고른다 */
  gift(k: keyof typeof UPGRADES) {
    return !!this.save.seen.gift && !this.save.seen.gifted && (k === 'lens' || k === 'oil') && !this.save.up[k];
  }
  buy(k: keyof typeof UPGRADES) {
    const s = this.save;
    if (this.canBuy(k) !== 'ok') return false;
    if (this.gift(k)) s.seen.gifted = 1;
    else s.spent += UPGRADES[k].steps[s.up[k] ?? 0].cost;
    s.up[k] = (s.up[k] ?? 0) + 1;
    if (k === 'cell') {
      s.cells++;
      this.p.hp = this.maxHp;
    }
    this.ev('upgrade', { k, x: this.p.x, y: this.p.y + 0.6 });
    return true;
  }
  solids(r: Room) {
    return r.ents.filter(
      e =>
        !e.dead &&
        ((e.stomp && !this.got(e.id)) ||
          (e.type === 'door' && e.closed) ||
          (e.type === 'gate' && !this.gateOpen(e)) ||
          (e.type === 'rubble' && !this.got(e.id))),
    );
  }
  plats(r: Room) {
    return r.ents.filter(e => e.type === 'mover' || (e.type === 'fall' && e.state < 2) || (e.type === 'strap' && e.k > 0.12));
  }
  /** 감을 수 있는 캡스턴. 씹힌 테이프가 매달려 있으면 먼저 떼어 내야 한다 */
  hooksIn(r: Room) {
    return r.ents.filter(e => e.type === 'hook' && !r.ents.some(q => q.type === 'chewed' && !q.dead && q.x0 === e.x0 && q.y0 === e.y0));
  }

  // ---------------------------------------------------------------- 한 프레임
  step(inp: Input, dt = 1 / 60) {
    const p = this.p;
    this.events.length = 0;
    if (p.state !== 'dead') this.save.time += dt;
    if (!inp.rew) this.rewReady = true;

    if (p.state === 'cut') {
      this.t += dt;
      if ((p.st -= dt) <= 0) p.state = 'play';
      return;
    }
    if (p.state === 'dead') {
      if ((p.st -= dt) <= 0) this.respawn();
      return;
    }
    if (p.state === 'dying' || p.state === 'hazard') return this.stepDown(inp, dt);
    if (p.state === 'rew') return this.stepRew(dt, inp);

    // 느린 밤: 데키만 빼고 세상이 느려진다
    const wdt = this.dropping('lull') ? dt * 0.3 : dt;
    this.t += wdt;
    if (inp.rew && this.canRew() && this.hist.length > 12) return this.startRew();
    if (inp.dropP) this.startDrop();
    if (inp.l || inp.r) this.save.used.move = 1;
    const near = this.room;
    this.updateMovers(near, wdt);
    this.stepHint(dt);
    this.stepSit(inp, dt);
    if (this.combo && (this.comboT -= dt) <= 0) this.combo = 0;
    this.stepPassives(dt);
    this.stepDrop(dt);

    const run = (this.has('up') ? 1.12 : 1) * (this.dropping('up') ? 1.45 : 1);
    movePlayer(
      { W: this.W, abil: this.abil, mod: { run }, sol: this.solids(near), plats: this.plats(near), hooks: this.hooksIn(near) },
      p,
      inp,
      dt,
      this.hooks,
    );
    p.inv -= dt;
    if (p.tape < K.regenTo && this.abil.rew) p.tape = Math.min(K.regenTo, p.tape + K.regen * dt);

    const r = this.W.roomAt(p.x, p.y + 0.5);
    if (r && r !== this.room) this.enterRoom(r);
    this.trackSafeSpot(dt);
    this.stepEnts(this.room, wdt, inp, false);
    if (p.state !== 'play') return;
    if (hazardTile(this.W, p)) this.hazard('spike');
    if ((p.state as string) === 'play') {
      this.hist.push([p.x, p.y, p.vx, p.vy, p.face, p.hp, p.ground, this.flow]);
      if (this.hist.length > this.histMax()) this.hist.shift();
    }
  }
  private hooks: MoveHooks = {
    ev: (t, d) => {
      this.ev(t, d);
      const u = this.save.used;
      if (t === 'jump') u.jump = 1;
      if (t === 'djump') {
        u.dbl = 1;
        this.addFlow(FLOW.djump, 'djump');
      }
      if (t === 'dash') {
        u.dash = 1;
        this.addFlow(FLOW.dash, 'dash');
      }
      if (t === 'hook') {
        u.wire = 1;
        this.addFlow(FLOW.dash, 'hook');
      }
      if (t === 'spin') {
        u.spin = 1;
        if (this.has('echo')) this.echoes.push({ t: 0.35, x: this.p.x, y: this.p.y });
      }
    },
    stomp: (s, i) => this.stompCrate(s, i),
    head: s => {
      if (s.type === 'crate') this.breakCrate(s);
      else if (s.type === 'tnt') this.arm(s);
    },
    land: s => {
      if (s.type === 'fall' && s.state === 0) {
        s.state = 1;
        s.t = 0.55;
        this.ev('crack', { x: s.x, y: s.y });
      }
    },
    ram: s => {
      if (s.type === 'crate') this.breakCrate(s);
    },
  };
  private stepDown(inp: Input, dt: number) {
    const p = this.p;
    p.st -= dt;
    if (inp.rew && this.canRew()) return this.startRew();
    if (p.st > 0) return;
    if (p.state === 'dying') {
      p.state = 'dead';
      p.st = 1;
      this.save.deaths++;
      this.ev('dead');
    } else {
      [p.x, p.y] = p.safe;
      Object.assign(p, { vx: 0, vy: 0, dashT: 0, spinT: 0, state: 'play', inv: 1.1, inNoise: false, on: null, fling: false, wet: 0 });
      this.hist = [];
      this.ev('safe');
    }
  }
  private trackSafeSpot(dt: number) {
    const p = this.p;
    if (!p.ground || p.on || p.oneway) {
      p.safeT = 0;
      return;
    }
    p.safeT += dt;
    const solid = (dx: number) => this.W.at(p.x + dx, p.y - 0.5) === T.SOLID;
    if (p.safeT > 0.12 && solid(0) && solid(-0.8) && solid(0.8) && !this.dangerAt(p.x, p.y)) p.safe = [p.x, p.y];
  }
  private dangerAt(x: number, y: number) {
    const b = { x: x - 0.8, y, w: 1.6, h: PH };
    return this.room.ents.some(
      e =>
        (e.type === 'laser' && hit(b, { x: e.x, y: e.y, w: 1, h: e.h })) ||
        (e.type === 'press' && hit(b, { x: e.x, y: e.y, w: e.w, h: e.h })) ||
        (ENEMIES[e.type] && !e.dead && hit({ ...b, x: x - 2, w: 4 }, e)),
    );
  }

  /** 아래를 누르고 가만히 있으면 앉아서 가슴속 테이프를 듣는다. 듣는 동안 되감기 테이프가 끝까지 찬다 */
  private stepSit(inp: Input, dt: number) {
    const p = this.p,
      ok = inp.d && !inp.l && !inp.r && !inp.jump && p.ground && !p.on && p.spinT <= 0 && !this.fighting && Math.abs(p.vx) < 0.2;
    if (!ok || this.foes().some(e => dist(e.x, e.y, p.x, p.y) < 8)) {
      if (p.sit >= 1) this.ev('stand');
      p.sit = 0;
      return;
    }
    const was = p.sit;
    p.sit += dt;
    if (was < 1 && p.sit >= 1) this.ev('sit');
    if (p.sit < 1) return;
    p.tape = Math.min(100, p.tape + 26 * dt);
    if (was < 7 && p.sit >= 7) this.ev('heard');
  }

  /** 막혔을 때만: 그 동작을 한 번도 안 썼고 그 자리에서 시간을 보내면 데키의 머리 위에 버튼이 뜬다. */
  private stepHint(dt: number) {
    const u = this.save.used,
      p = this.p,
      r = this.room;
    const near = (t: string) =>
      r.ents.some(e => e.type === t && !e.dead && !this.got(e.id) && Math.abs(e.x - p.x) < 2.6 && Math.abs(e.y - p.y) < 3.5);
    let k: string | null = null,
      wait = 4;
    if (!u.move) [k, wait] = ['move', 3];
    else if (!u.jump && r.id === 'dock' && p.x - r.x > 8) [k, wait] = ['jump', 2.5];
    else if (!u.spin && near('crate')) [k, wait] = ['spin', 3];
    else if (!u.drop && this.dropReady && this.foes().length) [k, wait] = ['drop', 0.6];
    else if (this.abil.rew && !u.rew && r.id === 'archive' && u.switch) k = 'rew';
    else if (this.abil.dash && !u.dash && r.id === 'arena') [k, wait] = ['dash', 3];
    else if (this.abil.dbl && !u.dbl && r.id === 'twin') k = 'jump';
    else if (this.abil.wire && !u.wire && r.id === 'tangle') [k, wait] = ['spin', 6];
    else if (
      !u.crank &&
      r.id === 'flooded' &&
      r.ents.some(e => e.type === 'strap' && Math.abs(e.x - 1 - p.x) < 2.6 && Math.abs(e.y0 - p.y) < 1)
    )
      [k, wait] = ['spin', 7];
    if (k !== this.hintK) {
      this.hintK = k;
      this.hintT = 0;
    } else if (k) this.hintT += dt;
    this.hint = k && this.hintT > wait ? k : null;
  }
  /** 늘어진 테이프 다리. 릴에 꽂힌 연필을 돌리면 팽팽해지고, 습기를 먹어 천천히 다시 늘어진다 */
  private stepStrap(e: Ent, dt: number) {
    if ((e.hold -= dt) <= 0) e.k = Math.max(0, e.k - dt / (e.slack ?? 11));
    const u = clamp((this.p.x - e.x) / e.w, 0, 1),
      y = e.y0 - 0.3 - (1 - e.k) * (e.deep ?? 3) * 4 * u * (1 - u);
    e.dy = this.p.on === e ? y - e.y : 0;
    e.y = y;
  }
  private updateMovers(r: Room, dt: number) {
    for (const e of r.ents) {
      if (e.type === 'strap') this.stepStrap(e, dt);
      if (e.type === 'mover' || (e.type === 'hook' && e.per)) {
        const [x, y] = moverPos({ x: e.x0, y: e.y0, x2: e.x2, y2: e.y2, per: e.per }, this.t);
        e.dx = Math.abs(x - e.x) > 1 ? 0 : x - e.x;
        e.dy = Math.abs(y - e.y) > 1 ? 0 : y - e.y;
        e.x = x;
        e.y = y;
      }
      if (e.type !== 'fall') continue;
      if (e.state === 1 && (e.t -= dt) <= 0) {
        e.state = 2;
        e.t = 2.2;
        this.ev('fall', { x: e.x, y: e.y });
      } else if (e.state === 2) {
        e.vy -= 40 * dt;
        e.y += e.vy * dt;
        if ((e.t -= dt) <= 0) {
          e.state = 0;
          e.vy = 0;
          e.y = e.y0;
          this.ev('back', { x: e.x, y: e.y });
        }
      }
    }
  }

  // ---------------------------------------------------------------- 되감기
  canRew() {
    return !!this.abil.rew && this.rewReady && this.hist.length > 4 && this.p.tape >= 14;
  }
  private get rewDiscount() {
    return (this.has('blank') ? 0.65 : 1) * (1 - 0.18 * (this.save.up.oil ?? 0));
  }
  private startRew() {
    const p = this.p;
    this.rewReady = false;
    p.state = 'rew';
    p.tape -= K.rewBase * this.rewDiscount;
    p.spinT = p.dashT = 0;
    p.hook = null;
    p.fling = false;
    this.rewAcc = this.rewT = this.rewBack = 0;
    this.rewMax = this.hist.length;
    this.save.rewinds++;
    this.save.used.rew = 1;
    this.ev('rewStart');
  }
  private stepRew(dt: number, inp: Input) {
    const p = this.p;
    this.rewT += dt;
    const sp = K.rewSlow + (K.rewFast - K.rewSlow) * clamp((this.rewT - 0.5) / 0.7, 0, 1),
      wdt = (dt * sp) / K.rewWorld;
    this.t += wdt;
    this.updateMovers(this.room, wdt);
    this.stepEnts(this.room, wdt, inp, true);
    this.rewAcc += sp;
    let h: Frame | undefined;
    while (this.rewAcc >= 1 && this.hist.length) {
      h = this.hist.pop();
      this.rewAcc--;
      this.rewBack++;
      p.tape -= (K.rewCost / 60) * this.rewDiscount;
    }
    if (h) {
      [p.x, p.y, p.vx, p.vy, p.face] = h;
      p.ground = h[6];
      p.hp = Math.max(p.hp, h[5]);
      this.flow = Math.max(this.flow, h[7]);
    }
    const r = this.W.roomAt(p.x, p.y + 0.5);
    if (r && r !== this.room) this.enterRoom(r);
    const stuck = overlapEnts(this.solids(this.room), p.x, p.y) || overlapTiles(this.W, p.x, p.y, p) || hazardTile(this.W, p);
    if (this.hist.length < 2 || ((!inp.rew || p.tape <= 0) && !stuck)) {
      p.hp = Math.max(1, p.hp);
      p.tape = Math.max(0, p.tape);
      Object.assign(p, {
        state: 'play',
        vx: p.vx * 0.4,
        vy: clamp(p.vy, -2, 6),
        inv: 0.7,
        airDash: true,
        djump: true,
        jumping: false,
        on: null,
      });
      this.ev('rewEnd');
    }
  }

  // ---------------------------------------------------------------- 피해
  get untouchable() {
    return this.dropping('cancel') || this.dropping('up');
  }
  hurt(fromX: number, n = 1, by?: string) {
    const p = this.p;
    if (p.inv > 0 || p.state !== 'play' || p.dashT > 0 || p.inNoise || this.untouchable || this.guard()) return false;
    this.flow = Math.max(0, this.flow - FLOW.hit);
    if (by && this.save.skill[by]) this.save.skill[by] = Math.max(0, this.save.skill[by] - 3);
    p.hp -= n;
    p.inv = 1.3;
    p.vx = (p.x < fromX ? -1 : 1) * 9;
    p.vy = 9;
    p.ground = p.fling = false;
    p.spinT = 0;
    p.hook = null;
    this.ev('hurt');
    if (p.hp <= 0) this.die();
    return true;
  }
  hazard(why: 'spike' | 'laser' | 'press') {
    const p = this.p;
    if (p.state !== 'play') return;
    if (why !== 'spike' && (p.inv > 0 || p.dashT > 0 || p.inNoise || this.untouchable)) return;
    if (this.guard()) {
      if (why !== 'spike') return;
    } else {
      this.flow = Math.max(0, this.flow - FLOW.hit);
      p.hp--;
      this.ev('hurt', { hz: 1 });
      if (p.hp <= 0) return this.die();
    }
    p.hook = null;
    p.state = 'hazard';
    p.st = this.canRew() ? 0.5 : 0.3;
  }
  private die() {
    this.p.hook = null;
    this.p.state = 'dying';
    this.p.st = this.canRew() ? 1.25 : 0.5;
    this.drop = null;
    this.ev('dying', { can: this.canRew() });
  }

  // ---------------------------------------------------------------- 상자와 보상
  breakCrate(c: Ent) {
    if (this.got(c.id)) return;
    const s = this.save,
      r = c.room;
    s.got[c.id] = 1;
    // 잇달아 부술수록 릴이 많이 나온다
    this.combo++;
    this.comboT = 1.5;
    const n = 2 + (Math.abs(Math.floor(c.x * 7 + c.y * 3)) % 3) + Math.min(6, this.combo - 1);
    this.ev('crate', { x: c.x + 0.5, y: c.y + 0.5, n: this.combo });
    this.gain(n, c.x + 0.5, c.y + 0.6);
    this.addFlow(FLOW.crate, 'crate');
    // 방의 상자를 전부 부수면 배송 완료 도장을 찍는다. 도장은 정비의 다음 단계를 연다
    const all = r.ents.filter(e => e.type === 'crate');
    if (all.length < 3 || s.got['stamp:' + r.id] || !all.every(e => this.got(e.id))) return;
    s.got['stamp:' + r.id] = 1;
    this.gain(15, this.p.x, this.p.y + 1);
    this.ev('stamp', { x: this.p.x, y: this.p.y + 1.2, n: this.stamps });
  }
  /** 받침이 사라진 상자는 떨어진다 */
  private dropCrate(c: Ent, r: Room, dt: number) {
    const holds = (t: number) => t !== T.AIR && t !== T.SPIKE_U && t !== T.SPIKE_D && t !== T.NOISE;
    const y0 = c.y;
    let floor = holds(this.W.at(c.x + 0.5, c.y - 0.02)) ? Math.floor(c.y - 0.02) + 1 : -1e9;
    for (const q of r.ents)
      if (q !== c && q.stomp && !q.dead && !this.got(q.id) && Math.abs(q.x - c.x) < 0.9 && q.y < c.y - 0.4)
        floor = Math.max(floor, q.y + 1);
    for (const q of r.ents)
      if (q.type === 'rubble' && !this.got(q.id) && c.x + 0.5 > q.x && c.x + 0.5 < q.x + q.w && q.y < c.y - 0.4)
        floor = Math.max(floor, q.y + q.h);
    if (c.y <= floor + 0.001) {
      c.y = Math.max(c.y, floor);
      c.vy = c.dy = 0;
      return;
    }
    c.vy = Math.max(-16, c.vy - 50 * dt);
    let ny = c.y + c.vy * dt;
    if (holds(this.W.at(c.x + 0.5, ny))) ny = Math.floor(ny) + 1;
    if (ny <= floor) {
      ny = floor;
      c.vy = 0;
    }
    c.y = ny;
    c.dy = c.y - y0;
    if (c.vy === 0) this.ev('land', { v: 6 });
  }
  /** 스핀으로 친 폭발 상자는 불이 붙은 채 굴러간다. 적이나 금 간 벽 쪽으로 차 보낸다 */
  private kick(c: Ent) {
    c.fuse = c.fuse > 0 ? Math.min(c.fuse, 1.5) : 1.5;
    c.kv = this.p.face * 13;
    c.flash = 0.4;
    this.addFlow(FLOW.dash, 'kick');
    this.save.used.kick = 1;
    this.ev('kick', { x: c.x + 0.5, y: c.y + 0.5 });
  }
  private rollTnt(c: Ent, dt: number) {
    const nx = c.x + c.kv * dt,
      fx = c.kv > 0 ? nx + 1 : nx,
      box = { x: nx + 0.05, y: c.y + 0.1, w: 0.9, h: 0.8 };
    for (const q of c.room.ents) if (q.type === 'crate' && !this.got(q.id) && hit(box, q)) this.breakCrate(q);
    if (this.foes().some(q => hit(box, q))) return this.explode(c);
    const wall = this.W.at(fx, c.y + 0.4) !== T.AIR && this.W.at(fx, c.y + 0.4) !== T.ONEWAY && this.W.at(fx, c.y + 0.4) !== T.NOISE;
    if (wall || this.solids(c.room).some(q => q !== c && q.type !== 'crate' && hit(box, q))) {
      c.kv = 0;
      this.ev('land', { v: 7 });
      return;
    }
    c.x = nx;
    if (!c.vy) c.kv *= 1 - 1.4 * dt;
  }
  private arm(c: Ent) {
    if (!c.fuse && !c.dead) {
      c.fuse = 3;
      this.ev('beep', { x: c.x, y: c.y, n: 3 });
    }
  }
  private stompCrate(s: Ent, inp: Input) {
    if (s.type === 'crate') {
      this.breakCrate(s);
      return inp.jump ? K.stompHi : K.stomp;
    }
    if (s.type === 'tnt') {
      this.arm(s);
      return inp.jump ? K.stompHi : K.stomp;
    }
    s.sq = 1;
    this.ev('boing', { x: s.x + 0.5, y: s.y + 1 });
    return K.bounce;
  }
  private explode(c: Ent) {
    if (c.dead) return;
    c.dead = true;
    c.fuse = 0;
    const x = c.x + 0.5,
      y = c.y + 0.5,
      p = this.p;
    this.ev('boom', { x, y });
    for (const e of [...this.room.ents, ...this.live]) {
      if (e === c || e.dead || this.got(e.id) || dist(e.x + (e.w || 1) / 2, e.y + (e.h || 1) / 2, x, y) > 2.7) continue;
      if (e.type === 'crate') this.breakCrate(e);
      else if (e.type === 'tnt') e.fuse = Math.min(e.fuse || 9, 0.12);
      else if (ENEMIES[e.type]) this.kill(e);
    }
    for (const e of this.room.ents)
      if (e.type === 'rubble' && !this.got(e.id) && Math.hypot(x - clamp(x, e.x, e.x + e.w), y - clamp(y, e.y, e.y + e.h)) < 2.6) {
        this.save.got[e.id] = 1;
        this.ev('rubble', { x: e.x + e.w / 2, y: e.y + e.h / 2, w: e.w, h: e.h });
      }
    if (dist(p.x, p.y + 0.6, x, y) < 2.4) this.hurt(x);
    blastMini(this, x, y, 2.9, 3, 1.3);
    if (this.inBossFight && dist(this.boss.x, this.boss.y, x, y) < 4) hitBoss(this, 2);
  }
  gain(n: number, x: number, y: number) {
    const s = this.save,
      p = this.p,
      per = this.reelsPerCell;
    s.reels += n;
    s.bank += n;
    p.tape = Math.min(100, p.tape + n * 1.6);
    this.ev('reel', { n, x, y });
    if (s.bank < per) return;
    s.bank -= per;
    if (p.hp < this.maxHp && p.hp > 0) {
      p.hp++;
      this.ev('heal');
    }
  }
  get reelsPerCell() {
    return this.has('lull') ? 28 : K.reelsPerCell;
  }
  kill(e: Ent) {
    if (e.dead) return;
    e.dead = true;
    if (!e.id.startsWith('wave:')) this.slain.add(e.id);
    const s = this.save;
    s.kills++;
    s.skill[e.type] = (s.skill[e.type] ?? 0) + 1;
    this.p.tape = Math.min(100, this.p.tape + 10);
    this.ev('kill', { x: e.x + e.w / 2, y: e.y + e.h / 2, kind: e.type });
    this.gain(e.hard ? 5 : 2, e.x + e.w / 2, e.y + 0.5);
    this.addFlow(FLOW.kill, 'kill' + e.type);
    const n = (s.codex[e.type] = (s.codex[e.type] ?? 0) + 1);
    if (s.mods.scope && (n === 1 || n === 5)) this.ev('codex', { kind: e.type, n });
  }
  /** 데키가 문 앞에 있는지. 멀리서 노리는 적은 이때 공격을 시작하지 않는다. */
  get atDoor() {
    return this.room.doors.some(d => dist(this.p.x, this.p.y, d.at[0], d.at[1]) < 5);
  }
  /** 위에서 밟았을 때의 튕김 */
  stompBounce(inv = 0.15) {
    const p = this.p;
    p.vy = this.jumpHeld ? K.stompHi : K.stomp;
    p.jumping = false;
    p.airDash = p.djump = true;
    p.inv = Math.max(p.inv, inv);
    this.ev('stomp', { x: p.x, y: p.y });
  }
  spinBox(): Box | null {
    const p = this.p,
      s = this.spinR();
    return p.spinT > 0 ? { x: p.x - 1.25 * s, y: p.y - 0.1, w: 2.5 * s, h: 1.45 + (s - 1) * 0.5 } : null;
  }

  // ---------------------------------------------------------------- 물체
  private stepEnts(r: Room, dt: number, inp: Input, ghost: boolean) {
    const p = this.p,
      body = bodyBox(p),
      spin = ghost ? null : this.spinBox();
    if (!ghost) {
      const mg = this.dropping('magnet') ? 11 : this.has('magnet') ? 2.8 : 1;
      for (const q of r.reels)
        if (!this.got(q.id) && Math.abs(q.x - p.x) < 0.8 * mg && Math.abs(q.y - p.y - 0.6) < mg) {
          this.save.got[q.id] = 1;
          this.gain(1, q.x, q.y);
        }
    }
    for (const e of [...r.ents, ...this.live]) {
      if (e.dead || (e.stomp && this.got(e.id))) continue;
      e.flash -= dt;
      if (e.sq > 0) e.sq -= dt * 4;
      if (ENEMIES[e.type]) this.stepEnemy(e, dt, body, spin, ghost);
      else this.stepThing(e, r, dt, inp, body, spin, ghost);
      if (p.state !== 'play' && p.state !== 'rew') return;
    }
    this.stepShots(r, dt, body, spin, ghost);
  }
  private stepThing(e: Ent, r: Room, dt: number, inp: Input, body: Box, spin: Box | null, ghost: boolean) {
    const p = this.p;
    if (ITEMS.has(e.type)) {
      if (!ghost) this.pickUp(e);
      return;
    }
    switch (e.type) {
      case 'drip':
        // 물줄기는 다치게 하지 않는다. 목도리를 적셔 캡스턴에서 미끄러지게 할 뿐이다
        if (!ghost && p.dashT <= 0 && (!e.on || laserOn(e, this.t)) && hit({ x: e.x + 0.15, y: e.y, w: 0.7, h: e.h }, body)) {
          if (p.wet <= 0) this.ev('soak', { x: p.x, y: p.y + 0.9 });
          p.wet = K.wet;
          if (p.hook) {
            this.ev('slip', { x: p.hook.x + 0.5, y: p.hook.y + 0.5, wet: true });
            letGo(p);
          }
        }
        break;
      case 'strap':
        // 양 끝의 릴에 연필이 꽂혀 있다
        if (spin && e.flash <= 0)
          for (const cx of [e.l ? e.x - 1.1 : null, e.r ? e.x + e.w + 1.1 : null])
            if (cx !== null && hit(spin, { x: cx - 0.6, y: e.y0, w: 1.2, h: 1.6 })) {
              e.flash = 0.4;
              e.turn = (e.turn ?? 0) + 1;
              e.k = Math.min(1, e.k + 0.36);
              e.hold = 2.5;
              this.save.used.crank = 1;
              this.ev('crank', { x: cx, y: e.y0 + 0.9, k: e.k });
            }
        break;
      case 'gate': {
        // 와이어 셔터: 손잡이에 목도리를 걸어 감아올린다
        if (e.need !== 'wire' || !spin || this.gateOpen(e) || e.flash > 0) break;
        const near = Math.hypot(p.x - clamp(p.x, e.x, e.x + e.w), p.y + 0.7 - clamp(p.y + 0.7, e.y, e.y + e.h));
        if (near > 3.4) break;
        e.flash = 0.4;
        const q = { x: e.x + e.w / 2, y: e.y + e.h / 2 };
        if (!this.abil.wire) this.ev('slip', q);
        else {
          this.save.got['open:' + e.pair] = 1;
          this.ev('winch', q);
        }
        break;
      }
      case 'crate':
        this.dropCrate(e, r, dt);
        if (spin && hit(spin, e)) this.breakCrate(e);
        break;
      case 'tnt': {
        this.dropCrate(e, r, dt);
        if (spin && hit(spin, e) && e.flash <= 0) this.kick(e);
        if (e.kv) this.rollTnt(e, dt);
        if (e.dead || e.fuse <= 0) break;
        const o = Math.ceil(e.fuse);
        e.fuse -= dt;
        if (e.fuse <= 0) this.explode(e);
        else if (Math.ceil(e.fuse) !== o) this.ev('beep', { x: e.x, y: e.y, n: Math.ceil(e.fuse) });
        break;
      }
      case 'laser':
        if (!ghost && laserOn(e, this.t) && hit({ x: e.x + 0.36, y: e.y, w: 0.28, h: e.h }, body)) this.hazard('laser');
        break;
      case 'press': {
        const k = pressY(e, this.t);
        if (k >= 1 && !e.dn) {
          e.dn = 1;
          this.ev('press', { x: e.x + 1, y: e.y });
        }
        if (k < 0.5) e.dn = 0;
        if (!ghost) this.stepPress(e, body);
        break;
      }
      case 'door':
        if (e.openT > 0 && (e.openT -= dt) <= 0) {
          if (hit(body, e)) e.openT = 0.05;
          else {
            e.closed = true;
            this.ev('doorClose', { x: e.x, y: e.y });
          }
        }
        break;
      case 'switch':
        e.t -= dt;
        if (spin && e.t <= 0 && hit(spin, { x: e.x, y: e.y, w: 0.9, h: 1.4 })) {
          const d = r.ents.find(q => q.type === 'door' && q.key === e.door)!;
          d.closed = false;
          d.openT = e.t = e.time;
          this.save.used.switch = 1;
          this.ev('switch', { x: e.x, y: e.y, time: e.time });
        }
        break;
      case 'breaker':
        if (spin && !this.got(e.id) && !this.fighting && hit(spin, { x: e.x, y: e.y, w: 1, h: 1.8 })) {
          this.save.got[e.id] = 1;
          const k = (Object.keys(POWER) as (keyof typeof POWER)[]).find(q => POWER[q].on.includes(r.id))!,
            on = POWER[k].on.filter(q => this.got('breaker:' + q)).length;
          this.ev('breaker', { x: e.x + 0.5, y: e.y + 1, k, on, of: POWER[k].on.length });
        }
        break;
      case 'ability': {
        const a = e.a as AbilityId;
        if (ghost || this.abil[a] || (e.arena && !this.got('arena:' + e.arena))) break;
        if (Math.abs(p.x - e.x - 0.5) < 1 && Math.abs(p.y - e.y) < 1.6) {
          this.abil[a] = 1;
          this.hist = [];
          Object.assign(p, { state: 'cut', st: 0.4, vx: 0, hook: null, tape: 100 });
          this.ev('ability', { a, x: e.x + 0.5, y: e.y + 1 });
        }
        break;
      }
      case 'deck':
        e.near = Math.abs(p.x - e.x - 1) < 1.8 && Math.abs(p.y - e.y) < 1.5 && !this.inBossFight;
        if (e.near && !ghost && inp.useP && p.ground) this.ev('deckMenu');
        break;
      case 'arena':
        this.stepArena(e, r);
        break;
      case 'mini':
        stepMini(this, e, dt, body, spin, ghost);
        break;
      case 'boss':
        stepBoss(this, e, dt, body, spin, ghost);
        break;
    }
  }
  /** 프레스: 내려찍는 머리에 깔릴 때만 다친다. 기둥은 옆에서 막기만 한다 */
  private stepPress(e: Ent, body: Box) {
    const p = this.p,
      q = pressBox(e, this.t);
    if (!hit(q, body)) return;
    const left = body.x + body.w - q.x, // 왼쪽으로 밀어낼 거리
      right = q.x + q.w - body.x,
      side = Math.min(left, right),
      falling = pressY(e, this.t) > pressY(e, this.t - 1 / 60);
    if (falling && side > 0.2 && body.y < q.y + 0.9) return this.hazard('press');
    // 올라가는 머리에 아래에서 부딪히면 고개만 숙인다
    if (body.y + body.h - q.y < 0.35 && body.y < q.y) {
      p.vy = Math.min(p.vy, 0);
      p.y = q.y - body.h - 0.01;
      return;
    }
    p.x += left < right ? -left : right;
    if ((left < right ? 1 : -1) * p.vx > 0) p.vx = 0;
  }
  private pickUp(e: Ent) {
    const p = this.p,
      s = this.save;
    if (this.got(e.id) || this.hidden(e) || Math.abs(p.x - e.x - 0.4) >= 0.9 || Math.abs(p.y - e.y) >= 1.3) return;
    s.got[e.id] = 1;
    if (e.type === 'cell') {
      s.cells++;
      p.hp = this.maxHp;
    }
    if (e.type === 'track') {
      s.mix.own[e.k as SongId] = 1;
      if (!this.has(e.k)) this.mixToggle(e.k);
    }
    if (e.type === 'spool') s.mix.cap = Math.min(90, s.mix.cap + 30);
    if (e.type === 'scarf') s.scarf++;
    if (e.type === 'mod') {
      s.mods[e.k as 'map'] = 1;
      if (e.k === 'mixer') {
        s.mix.own.up = 1;
        if (!this.has('up')) this.mixToggle('up');
      }
    }
    this.ev(e.type === 'track' ? 'gotTrack' : e.type, { n: e.n, k: e.k, x: e.x + 0.4, y: e.y + 0.6 });
  }
  private stepShots(r: Room, dt: number, body: Box, spin: Box | null, ghost: boolean) {
    const p = this.p,
      m = this.mini,
      b = this.boss;
    for (const s of this.shots) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (this.W.at(s.x, s.y) === T.SOLID) s.life = 0;
      if (spin && !s.ref && dist(s.x, s.y, p.x, p.y + 0.6) < 1.6) {
        const [tx, ty] = this.inBossFight ? [b.x, b.y] : m ? [m.x, m.y + 1] : [s.ox, s.oy],
          d = dist(tx, ty, s.x, s.y) || 1;
        Object.assign(s, { vx: ((tx - s.x) / d) * 17, vy: ((ty - s.y) / d) * 17, ref: 1, life: 2 });
        this.addFlow(FLOW.deflect, 'deflect');
        this.ev('deflect', { x: s.x, y: s.y });
      } else if (!s.ref && !ghost && hit({ x: s.x - 0.25, y: s.y - 0.25, w: 0.5, h: 0.5 }, body)) {
        if (this.dropping('cancel') || this.hurt(s.x)) s.life = 0;
      }
      if (s.ref && s.life > 0 && blastMini(this, s.x, s.y, 0.7, 1)) s.life = 0;
      if (s.ref) {
        const q = this.foes().find(e => hit({ x: s.x - 0.4, y: s.y - 0.4, w: 0.8, h: 0.8 }, e));
        if (q) {
          this.kill(q);
          s.life = 0;
        }
        if (this.inBossFight && dist(s.x, s.y, b.x, b.y) < 2) {
          hitBoss(this, 1);
          s.life = 0;
        }
      }
      if (s.life <= 0) this.ev('pop', { x: s.x, y: s.y });
    }
    this.shots = this.shots.filter(s => s.life > 0);
    void r;
  }
  shoot(x: number, y: number, vx: number, vy: number) {
    this.shots.push({ x, y, vx, vy, ox: x, oy: y, life: 5 });
    this.ev('shot', { x, y });
  }

  // ---------------------------------------------------------------- 적: 공통 처리
  private stepEnemy(e: Ent, dt: number, body: Box, spin: Box | null, ghost: boolean) {
    const p = this.p,
      W = this.W,
      def = ENEMIES[e.type];
    if (e.held) {
      // 대흡인에 붙잡힌 적
      e.x += (p.x - e.w / 2 - e.x) * 5 * dt;
      e.y += (p.y + 1.6 - e.y) * 5 * dt;
      e.sat = e.real = null;
      return;
    }
    if (e.hard) dt *= 1.35;
    e.t += dt;
    if (e.kb) {
      e.x += e.kb * dt;
      e.kb *= 0.86;
      if (Math.abs(e.kb) < 0.5) e.kb = 0;
      if (W.at(e.x + (e.kb > 0 ? e.w : 0), e.y + 0.3) === T.SOLID) {
        e.x -= e.kb * dt;
        e.kb = 0;
      }
    }
    const walk = (v: number) => {
      if (e.still) {
        e.dir = p.x < e.x ? -1 : 1;
        return;
      }
      const nx = e.x + e.dir * v * dt,
        fx = e.dir > 0 ? nx + e.w : nx,
        g = W.at(fx, e.y - 0.5);
      const cliff = g !== T.SOLID && g !== T.CONV_L && g !== T.CONV_R;
      // 문 앞은 비워 둔다. 방에 들어서자마자 맞는 일이 없어야 한다
      const fence = e.room.doors.some(d => Math.abs(d.at[1] - e.y) < 3 && Math.abs(fx - d.at[0]) < 7 && Math.sign(d.at[0] - fx) === e.dir);
      if (
        cliff ||
        fence ||
        W.at(fx, e.y + 0.3) !== T.AIR ||
        this.solids(e.room).some(s => hit({ x: nx, y: e.y + 0.1, w: e.w, h: 0.5 }, s))
      ) {
        e.dir *= -1;
        e.rush = 0;
      } else e.x = nx;
    };
    if (def.step?.({ sim: this, e, dt, ghost, spin, body, walk }) || ghost || e.dead) return;

    if (spin && hit(spin, e)) {
      if (!def.armored) return this.kill(e);
      if (e.flash <= 0) {
        e.flash = 0.3;
        e.kb = (e.x + e.w / 2 > p.x ? 1 : -1) * 11;
        e.rush = e.t = 0;
        p.vx = -Math.sign(e.kb) * 6;
        this.ev('clang', { x: e.x + 0.5, y: e.y + 0.6 });
      }
    }
    if (!hit({ x: e.x + 0.1, y: e.y + 0.05, w: e.w - 0.2, h: e.h - 0.1 }, body)) return;
    if (this.dropping('up') || (p.hook && Math.hypot(p.vx, p.vy) > 5)) return this.kill(e); // 매달려 흔들리는 몸은 그대로 무기다
    if (p.vy < -1 && p.y > e.y + e.h * 0.35 && !def.spiky) {
      this.stompBounce();
      this.kill(e);
    } else this.hurt(e.x + e.w / 2, 1, e.type);
  }
  private stepArena(a: Ent, r: Room) {
    if (this.got('arena:' + a.key)) return;
    const doors = r.ents.filter(q => q.type === 'door'),
      p = this.p;
    if (!a.on) {
      if (p.x > r.x + a.x1 && p.x < r.x + a.x2 && p.ground) {
        // 중간보스를 한 번 본 뒤로는 앞의 결함들을 다시 치우지 않아도 된다
        const m = r.ents.find(q => q.type === 'mini' && q.arena === a.key);
        Object.assign(a, { on: true, wave: m && this.save.seen['mini:' + m.k] ? a.waves.length - 1 : -1, mobs: [] });
        for (const d of doors) {
          d.closed = true;
          d.openT = 0;
        }
        this.ev('lock');
      }
      return;
    }
    if (!a.mobs.every((m: Ent) => m.dead)) return;
    a.wave++;
    if (a.wave >= a.waves.length) {
      // 마지막은 중간보스. 쓰러뜨려야 격벽이 열린다
      const m = r.ents.find(q => q.type === 'mini' && q.arena === a.key);
      if (m && !m.dead) {
        a.wave = a.waves.length - 1;
        startMini(this, m);
        return;
      }
      this.save.got['arena:' + a.key] = 1;
      a.on = false;
      this.live = [];
      for (const d of doors) d.closed = false;
      this.ev('unlock');
      return;
    }
    a.mobs = a.waves[a.wave].map(([type, x, y]: [string, number, number], i: number) => {
      const m = { type, x: r.x + x, y: r.y + y, id: `wave:${a.wave}:${i}` } as Ent;
      this.initEnt(m, r);
      this.ev('spawn', { x: m.x + 0.5, y: m.y + 0.5 });
      return m;
    });
    this.live = a.mobs;
    p.inv = Math.max(p.inv, 0.5);
  }
}
