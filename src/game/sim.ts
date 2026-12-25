/**
 * 게임 규칙 전체. 화면이나 소리를 전혀 모르며, 일어난 일은 events로 내보낸다.
 * 적과 보스의 행동은 zones/<구역>에 있고, 여기서는 불러서 돌리기만 한다.
 */
import { ABILITIES } from '../abilities/index.ts';
import { songOf } from '../songs/index.ts';
import type { Drop, SongDef } from '../songs/song.ts';
import { ENEMIES } from '../zones/index.ts';
import { type Boss, hitBoss, resetBoss } from '../zones/core/boss.ts';
import { type UpgradeId, upgradeOf } from '../items/upgrades.ts';
import { buildWorld } from '../world/build.ts';
import { POWER } from '../world/map.ts';
import { isCrest } from '../things/horn.ts';
import { thingOf } from '../things/index.ts';
import { all, one } from '../engine/find.ts';
import type { Blow } from '../things/thing.ts';
import { FLOW, K, MASTERY, PH, T } from '../engine/constants.ts';
import { bodyBox, clamp, hazardTile, hit, movePlayer, newBody, overlapEnts, overlapTiles } from '../engine/physics.ts';
import { blastMini, hitMini, type Mini } from '../zones/minis/rules.ts';
import { newSave } from './save.ts';
import type { GameEvent, Send } from '../engine/events.ts';
import type {
  AbilityId,
  Box,
  EnemyName,
  Ent,
  Frame,
  Input,
  MoveHooks,
  Need,
  Player,
  Room,
  RoomHint,
  Save,
  Shot,
  SongId,
  World,
} from '../engine/types.ts';

type Foe = Ent & { type: EnemyName };
export interface ActiveDrop extends Drop {
  k: SongId;
}

const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(ax - bx, ay - by);

export class Sim {
  W: World = buildWorld();
  save: Save;
  p!: Player;
  room!: Room;
  boss!: Boss;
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
  comboT = 0;

  /** 녹음 레벨 0~100 */
  flow = 0;
  drop: ActiveDrop | null = null;
  shield = false;
  shieldT = 0;
  hint: string | null = null;
  jumpHeld: boolean | number | undefined = false;

  /** 일시정지가 풀릴 때까지 남은 초. 0보다 크면 데키만 움직인다 */
  still = 0;
  /** 더블 데크에서 지금 도는 쪽. 발을 구를 때마다 바뀐다 */
  side: 0 | 1 = 0;

  rewBack = 0;
  rewMax = 0;
  private rewT = 0;
  private rewAcc = 0;
  private rewReady = true;
  /** 되감기 버튼을 누르고 있던 시간 */
  private keyT = 0;
  private perch: Ent | null = null;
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
  ev: Send = (type, ...d) => {
    this.events.push({ type, ...d[0] } as GameEvent);
  };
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
  /** 문이 열렸는지. 어떤 문은 능력이 있어도 앞에서 직접 써야 열린다 */
  gateOpen(e: { need: Need; pair: string }) {
    return ABILITIES[e.need as AbilityId]?.latch ? this.got('open:' + e.pair) : this.passes(e.need);
  }
  passes(need: Need) {
    if (need === 'null') return this.save.done;
    if (need === 'power1' || need === 'power2') return !!this.abil[POWER[need].had] || POWER[need].on.every(r => this.got('breaker:' + r));
    return !!this.abil[need];
  }
  /** 지금 싸우고 있는 중간보스 */
  get mini(): Mini | null {
    return one(this.room, 'mini', e => e.on && !e.dead) ?? null;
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
    return one(this.room, 'deck', e => e.near) ?? null;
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
  /** 끼운 곡이 늘 주는 효과. 없으면 undefined */
  give<K extends keyof NonNullable<SongDef['give']>>(what: K) {
    if (this.save.mods.mixer)
      for (const k of this.save.mix.order) {
        const v = songOf(k).give?.[what];
        if (v !== undefined) return v;
      }
  }
  /** 지금 터뜨린 곡의 효과 */
  burst<K extends keyof NonNullable<SongDef['burst']>>(what: K) {
    return this.drop ? songOf(this.drop.k).burst?.[what] : undefined;
  }
  mixLen() {
    return this.save.mix.order.reduce((n, k) => n + songOf(k).len, 0);
  }
  mixToggle(k: SongId): 'in' | 'out' | 'full' {
    const m = this.save.mix,
      i = m.order.indexOf(k);
    if (i >= 0) {
      m.order.splice(i, 1);
      return 'out';
    }
    if (this.mixLen() + songOf(k).len > m.cap) return 'full';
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
    return this.give('spin') ?? 1;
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
    const song = songOf(k);
    this.drop = { k, t: 0, dur: song.dur, n: 0 };
    this.flow = 0;
    for (const h of this.hist) h[7] = 0; // 되감아서 다시 채우지는 못한다
    song.start?.(this, this.drop);
    this.ev('drop', { k, x: p.x, y: p.y + 0.6 });
  }
  private stepDrop(dt: number) {
    const d = this.drop;
    if (!d) return;
    d.t += dt;
    songOf(d.k).step?.(this, d, dt);
    if (d.t < d.dur) return;
    this.drop = null;
    this.ev('dropEnd', { k: d.k });
  }
  /** 살아 있는 적 전부 */
  foes() {
    return [...this.room.ents, ...this.live].filter((e): e is Foe => !!ENEMIES[e.type] && !e.dead);
  }
  /** 물건을 친다. 어떻게 되는지는 물건마다 다르다 */
  strike(e: Ent, by: Blow) {
    thingOf(e.type)?.struck?.(this, e, by);
  }
  touches(e: Ent, b: Box) {
    const at = e.sat ?? (e.real ? [e.real] : null);
    return at ? at.some(q => hit(b, { x: q.x - 0.45, y: q.y - 0.45, w: 0.9, h: 0.9 })) : hit(b, e);
  }
  bossBox(): Box {
    return { x: this.boss.x - 1.7, y: this.boss.y - 1.5, w: 3.4, h: 3 };
  }
  blast(x: number, y: number, r: number, bossDmg: number) {
    for (const e of this.foes()) if (dist(e.x + e.w / 2, e.y + e.h / 2, x, y) < r + 0.5) this.kill(e);
    for (const e of this.room.ents) {
      if (this.got(e.id) || e.dead || dist(e.x + 0.5, e.y + 0.5, x, y) > r) continue;
      this.strike(e, 'blast');
    }
    if (this.inBossFight && dist(this.boss.x, this.boss.y, x, y) < r + 2) hitBoss(this, bossDmg);
    blastMini(this, x, y, r, bossDmg);
  }
  private stepPassives(dt: number) {
    const every = this.give('guard');
    if (every) {
      if (!this.shield && (this.shieldT += dt) >= every) {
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
      if (!ENEMIES[e.type]) this.strike(e, 'echo');
      else if (!ENEMIES[e.type].armored) this.kill(e);
    }
    if (this.inBossFight && this.boss.mode === 'slam' && this.boss.k && hit(b, this.bossBox())) hitBoss(this, 1);
    const m = this.mini;
    if (m?.parts.some(k => k.open && hit(b, k))) hitMini(this, m, 1);
  }

  // ---------------------------------------------------------------- 방과 부활
  initEnt(e: Ent, r: Room) {
    e.room = r;
    const def = thingOf(e.type),
      s = def?.size ?? ENEMIES[e.type]?.size;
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
      sat: null,
      real: null,
      held: false,
      kb: 0,
      rush: 0,
    });
    e.hard = !!ENEMIES[e.type] && (this.save.skill[e.type] ?? 0) >= MASTERY;
    e.stomp = !!def?.stomp;
    e.bouncy = !!def?.bouncy;
    def?.init?.(this, e);
  }
  resetRoom(r: Room) {
    for (const e of r.ents) {
      const def = thingOf(e.type);
      if (!def || def.resets) {
        e.x = e.x0;
        e.y = e.y0;
        this.initEnt(e, r);
        if (!def && this.slain.has(e.id)) e.dead = true;
      }
      def?.enter?.(this, e);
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
    const h = this.foes().find(e => e.hard && !this.save.hard[e.type]);
    if (h) {
      this.save.hard[h.type] = 1;
      this.ev('hard', { kind: h.type });
    }
  }
  respawn(first = false) {
    this.still = 0;
    const home = this.save.deck && this.W.rooms[this.save.deck],
      d = home && one(home, 'deck');
    const [x, y] = d ? [d.x + 1, d.y] : this.start;
    this.slain.clear();
    this.p = { ...newBody(x, y), hp: this.maxHp, tape: 100, inv: 1, state: 'play', st: 0, safe: [x, y], safeT: 0, sit: 0 };
    this.hist = [];
    this.shots = [];
    this.flow = 0;
    this.drop = null;
    this.shield = !!this.give('guard');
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
    return this.W.list.filter(r => this.save.visited[r.id] && one(r, 'deck'));
  }
  /** 다른 덱으로 옮겨 가서 바로 녹음한다 */
  travel(id: string) {
    const r = this.W.rooms[id],
      d = r && one(r, 'deck');
    if (!d || !this.save.mods.travel || !this.deck || r === this.room || this.fighting) return false;
    Object.assign(this.p, { x: d.x + 1, y: d.y, vx: 0, vy: 0, safe: [d.x + 1, d.y], on: null, hook: null, sit: 0 });
    this.hist = [];
    this.enterRoom(r);
    d.near = true;
    this.ev('travel', { x: d.x + 1, y: d.y + 1 });
    return this.record();
  }
  /** 정비: 모은 릴을 쓴다 */
  canBuy(k: UpgradeId): 'ok' | 'max' | 'reels' | 'stamps' {
    const n = this.save.up[k] ?? 0,
      u = upgradeOf(k).steps[n];
    if (u && this.gift(k)) return 'ok';
    return !u ? 'max' : this.stamps < u.stamps ? 'stamps' : this.purse < u.cost ? 'reels' : 'ok';
  }
  /** 정비사가 내주는 첫 부품. 가벼운 것 둘 가운데 하나를 고른다 */
  gift(k: UpgradeId) {
    return !!this.save.seen.gift && !this.save.seen.gifted && upgradeOf(k).gift && !this.save.up[k];
  }
  buy(k: UpgradeId) {
    const s = this.save;
    if (this.canBuy(k) !== 'ok') return false;
    if (this.gift(k)) s.seen.gifted = 1;
    else s.spent += upgradeOf(k).steps[s.up[k] ?? 0].cost;
    s.up[k] = (s.up[k] ?? 0) + 1;
    const more = upgradeOf(k).cells;
    if (more) {
      s.cells += more;
      this.p.hp = this.maxHp;
    }
    this.ev('upgrade', { k, x: this.p.x, y: this.p.y + 0.6 });
    return true;
  }
  /** 지금 몸을 막는 물건 */
  solids(r: Room) {
    return r.ents.filter(e => !e.dead && thingOf(e.type)?.solid?.(this, e));
  }
  /** 지금 디딜 수 있는 발판 */
  plats(r: Room) {
    const own = r.ents.filter(e => thingOf(e.type)?.plat?.(e));
    if (this.still <= 0) return own;
    // 멈춘 소리는 그 자리에 굳는다
    return [...own, ...r.ents.flatMap(e => thingOf(e.type)?.crests?.(this, e) ?? []), ...this.shots.flatMap(s => s.crest ?? [])];
  }
  /** 감을 수 있는 캡스턴. 씹힌 테이프가 매달려 있으면 먼저 떼어 내야 한다 */
  hooksIn(r: Room) {
    return all(r, 'hook').filter(e => !r.ents.some(q => ENEMIES[q.type]?.onHook && !q.dead && q.x0 === e.x0 && q.y0 === e.y0));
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
    const back = this.rewKey(inp, dt);
    if (this.still > 0 && this.still <= dt) this.roll();
    this.still = Math.max(0, this.still - dt);
    const wdt = this.still > 0 ? 0 : dt * (this.burst('slow') ?? 1);
    this.t += wdt;
    if (back) return this.startRew();
    if (inp.dropP) this.startDrop();
    if (inp.l || inp.r) this.save.used.move = 1;
    const near = this.room;
    this.updateMovers(near, wdt);
    this.stepHint(dt);
    this.stepSit(inp, dt);
    if (this.combo && (this.comboT -= dt) <= 0) this.combo = 0;
    this.stepPassives(dt);
    this.stepDrop(dt);

    const run = (this.give('run') ?? 1) * (this.burst('run') ?? 1);
    movePlayer(
      { W: this.W, abil: this.abil, mod: { run }, sol: this.solids(near), plats: this.plats(near), hooks: this.hooksIn(near) },
      p,
      inp,
      dt,
      this.hooks,
    );
    p.inv -= dt;
    if (p.tape < K.regenTo && this.abil.rew && this.still <= 0) p.tape = Math.min(K.regenTo, p.tape + K.regen * dt);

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
    ev: (t, ...d) => {
      this.ev(t, ...d);
      const u = this.save.used;
      if (t === 'jump' || t === 'djump') this.swap();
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
        const later = this.give('echo');
        if (later) this.echoes.push({ t: later, x: this.p.x, y: this.p.y });
      }
    },
    stomp: (s, i) => thingOf(s.type)?.stomp?.(this, s, i) ?? 0,
    head: s => this.strike(s, 'head'),
    ram: s => this.strike(s, 'ram'),
    land: s => {
      if (isCrest(s) && s !== this.perch) this.ev('perch', { x: s.x + s.w / 2, y: s.y + s.h });
      this.perch = s;
      thingOf(s.type)?.land?.(this, s);
    },
  };
  private swap() {
    this.side = this.side ? 0 : 1;
    if (one(this.room, 'duo')) this.ev('swap', { side: this.side });
  }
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
    return this.room.ents.some(e => {
      const at = thingOf(e.type)?.danger?.(e);
      return at ? hit(b, at) : ENEMIES[e.type] && !e.dead && hit({ ...b, x: x - 2, w: 4 }, e);
    });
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
    else if (r.hint && !r.hint.abil && this.stuck(r.hint)) [k, wait] = [r.hint.show, r.hint.wait];
    else if (!u.spin && near('crate')) [k, wait] = ['spin', 3];
    else if (!u.drop && this.dropReady && this.foes().length) [k, wait] = ['drop', 0.6];
    else if (r.hint && this.stuck(r.hint)) [k, wait] = [r.hint.show, r.hint.wait];
    if (k !== this.hintK) {
      this.hintK = k;
      this.hintT = 0;
    } else if (k) this.hintT += dt;
    this.hint = k && this.hintT > wait ? k : null;
  }
  private stuck(h: RoomHint) {
    const u = this.save.used,
      x = this.p.x - this.room.x,
      y = this.p.y - this.room.y;
    if (u[h.until] || (h.abil && !this.abil[h.abil]) || (h.after && !u[h.after]) || x <= (h.from ?? -1)) return false;
    return !h.at || h.at.some(q => Math.abs(q[0] - x) < 2.6 && Math.abs(q[1] - y) < 1);
  }
  private updateMovers(r: Room, dt: number) {
    for (const e of r.ents) thingOf(e.type)?.carry?.(this, e, dt);
  }

  // ---------------------------------------------------------------- 되감기
  canRew() {
    return !!this.abil.rew && this.rewReady && this.hist.length > 4 && this.p.tape >= 14;
  }
  private get rewDiscount() {
    return (this.give('rewind') ?? 1) * (1 - 0.18 * (this.save.up.oil ?? 0));
  }
  /** 누르고 있으면 되감고 짧게 누르면 멈춘다. 일시정지를 얻기 전에는 누르는 즉시 되감는다 */
  private rewKey(inp: Input, dt: number) {
    const ready = this.canRew() && this.hist.length > 12;
    if (!this.abil.pause) return !!inp.rew && ready;
    if (inp.rew) return (this.keyT += dt) >= K.tap && ready;
    if (this.keyT > 0 && this.keyT < K.tap) this.tapPause();
    this.keyT = 0;
    return false;
  }
  private tapPause() {
    const p = this.p;
    if (this.still > 0) return this.roll();
    if (p.tape < K.pauseCost) return;
    p.tape -= K.pauseCost;
    this.still = this.fighting ? K.pauseFight : K.pause;
    this.perch = null;
    this.save.used.pause = 1;
    this.ev('halt', { x: p.x, y: p.y + 0.6 });
  }
  /** 다시 돌아간다 */
  private roll() {
    if (this.still <= 0) return;
    this.still = 0;
    this.ev('roll');
  }
  private startRew() {
    const p = this.p;
    this.roll();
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
    return !!this.burst('safe');
  }
  hurt(fromX: number, n = 1, by?: string) {
    const p = this.p;
    if (this.still > 0 || p.inv > 0 || p.state !== 'play' || p.dashT > 0 || p.inNoise || this.untouchable || this.guard()) return false;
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
    if (why !== 'spike' && (this.still > 0 || p.inv > 0 || p.dashT > 0 || p.inNoise || this.untouchable)) return;
    if (this.guard()) {
      if (why !== 'spike') return;
    } else {
      this.flow = Math.max(0, this.flow - FLOW.hit);
      p.hp--;
      this.ev('hurt', { hz: 1 });
      if (p.hp <= 0) return this.die();
    }
    this.roll();
    p.hook = null;
    p.state = 'hazard';
    p.st = this.canRew() ? 0.5 : 0.3;
  }
  private die() {
    this.roll();
    this.p.hook = null;
    this.p.state = 'dying';
    this.p.st = this.canRew() ? 1.25 : 0.5;
    this.drop = null;
    this.ev('dying', { can: this.canRew() });
  }

  // ---------------------------------------------------------------- 상자와 보상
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
    return this.give('reels') ?? K.reelsPerCell;
  }
  kill(e: Ent) {
    const kind = e.type as EnemyName;
    if (e.dead) return;
    e.dead = true;
    if (!e.id.startsWith('wave:')) this.slain.add(e.id);
    const s = this.save;
    s.kills++;
    s.skill[e.type] = (s.skill[e.type] ?? 0) + 1;
    this.p.tape = Math.min(100, this.p.tape + 10);
    this.ev('kill', { x: e.x + e.w / 2, y: e.y + e.h / 2, kind });
    this.gain(e.hard ? 5 : 2, e.x + e.w / 2, e.y + 0.5);
    this.addFlow(FLOW.kill, 'kill' + e.type);
    const n = (s.codex[e.type] = (s.codex[e.type] ?? 0) + 1);
    if (s.mods.scope && (n === 1 || n === 5)) this.ev('codex', { kind, n });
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
      const mg = this.burst('pull') ?? this.give('pull') ?? 1;
      for (const q of r.reels)
        if (!this.got(q.id) && Math.abs(q.x - p.x) < 0.8 * mg && Math.abs(q.y - p.y - 0.6) < mg) {
          this.save.got[q.id] = 1;
          this.gain(1, q.x, q.y);
        }
    }
    for (const e of [...r.ents, ...this.live]) {
      if (e.dead || (e.stomp && this.got(e.id))) continue;
      e.flash -= dt;
      if (e.sq && e.sq > 0) e.sq -= dt * 4;
      const def = thingOf(e.type);
      if (!def) this.stepEnemy(e, dt, body, spin, ghost);
      else if (def.take) {
        if (!ghost && this.reach(e)) {
          this.save.got[e.id] = 1;
          def.take(this, e);
        }
      } else def.step?.({ sim: this, e, r, dt, inp, body, spin, ghost });
      if (p.state !== 'play' && p.state !== 'rew') return;
    }
    this.stepShots(r, dt, body, spin, ghost);
  }
  /** 주울 수 있는 물건에 닿았는지 */
  private reach(e: Ent) {
    const p = this.p;
    return !this.got(e.id) && !this.hidden(e) && Math.abs(p.x - e.x - 0.4) < 0.9 && Math.abs(p.y - e.y) < 1.3;
  }
  private stepShots(r: Room, dt: number, body: Box, spin: Box | null, ghost: boolean) {
    const p = this.p,
      m = this.mini,
      b = this.boss;
    for (const s of this.shots) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.crest) Object.assign(s.crest, { x: s.x - s.crest.w / 2, y: s.y - s.crest.h / 2 });
      if (this.W.at(s.x, s.y) === T.SOLID) s.life = 0;
      if (spin && !s.ref && dist(s.x, s.y, p.x, p.y + 0.6) < 1.6) {
        const [tx, ty] = this.inBossFight ? [b.x, b.y] : m ? [m.x, m.y + 1] : [s.ox, s.oy],
          d = dist(tx, ty, s.x, s.y) || 1;
        Object.assign(s, { vx: ((tx - s.x) / d) * 17, vy: ((ty - s.y) / d) * 17, ref: 1, life: 2 });
        this.addFlow(FLOW.deflect, 'deflect');
        this.ev('deflect', { x: s.x, y: s.y });
      } else if (!s.ref && !ghost && hit(s.crest ?? { x: s.x - 0.25, y: s.y - 0.25, w: 0.5, h: 0.5 }, body)) {
        if (this.burst('mute') || this.hurt(s.x)) s.life = 0;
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
    if (this.burst('ram') || (p.hook && Math.hypot(p.vx, p.vy) > 5)) return this.kill(e); // 매달려 흔들리는 몸은 그대로 무기다
    if (p.vy < -1 && p.y > e.y + e.h * 0.35 && !def.spiky) {
      this.stompBounce();
      this.kill(e);
    } else this.hurt(e.x + e.w / 2, 1, e.type);
  }
}
