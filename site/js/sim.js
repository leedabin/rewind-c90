// 게임 규칙 전체. 화면이나 소리를 전혀 모르며, 일어난 일은 events로 내보낸다. (Node에서도 돌아간다)
import { buildWorld, T, CW, CH, ABIL } from './level.js';
import { TRACKS } from './data.js';

export const K = { // 조작감 튜닝 값: 여기만 만지면 손맛이 바뀐다
  run: 8.2, acc: 85, airAcc: 58, fric: 95, airFric: 26,
  gUp: 54, gDown: 66, gCut: 130, maxFall: 21, jump: 19.2, djump: 17.2, coyote: .09, buffer: .13,
  dash: 21, dashT: .18, dashCd: .32, spinT: .36, spinCd: .16, bounce: 26, stomp: 14, stompHi: 20,
  hist: 192, lowG: .45, rewSlow: 1, rewFast: 1.7, rewWorld: 3.6, // 되감기: 1배속으로 시작해 1.7배속까지. 세계는 (배속/rewWorld)로 느려져 퍼즐 타이밍이 유지된다
  rewCost: 11, rewBase: 7, regenTo: 48, regen: 7, conv: 4.2, reelsPerCell: 40,
};
export const PW = .72, PH = 1.25;
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const box = p => ({ x: p.x - PW / 2, y: p.y, w: PW, h: PH });
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
const isSolid = (t, p) => t === T.SOLID || t === T.CONV_L || t === T.CONV_R || (t === T.NOISE && !(p.dashT > 0 || p.inNoise));

export const newPlayer = (x, y) => ({ x, y, vx: 0, vy: 0, face: 1, ground: true, coy: 0, buf: 0, dashT: 0, dashCd: 0, airDash: true, djump: true, spinT: 0, spinCd: 0, inNoise: false, conv: 0, on: null, jumping: false });

function overlapTiles(W, x, y, p) {
  const x0 = Math.floor(x - PW / 2 + 1e-4), x1 = Math.floor(x + PW / 2 - 1e-4), y0 = Math.floor(y + 1e-4), y1 = Math.floor(y + PH - 1e-4);
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (isSolid(W.at(i, j), p)) return true;
  return false;
}
const overlapEnts = (sol, x, y) => { const b = { x: x - PW / 2 + 1e-4, y: y + 1e-4, w: PW - 2e-4, h: PH - 2e-4 }; for (const s of sol) if (hit(b, s)) return s; return null; };

// 플레이어 한 프레임. env = { W, sol: 고체 엔티티, plats: 얇은 이동 발판, abil }, hk = 콜백
export function movePlayer(env, p, inp, dt, hk) {
  const W = env.W, gz = W.zoneAt(p.x, p.y + .5) === 5 ? K.lowG : 1, dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
  p.dashCd -= dt; p.spinCd -= dt; p.buf = inp.jumpP ? K.buffer : p.buf - dt;
  if (p.spinT > 0) { p.spinT -= dt; if (p.spinT <= 0) p.spinCd = K.spinCd * (env.mod?.cd ?? 1); }
  if (inp.spinP && p.spinT <= 0 && p.spinCd <= 0) { p.spinT = K.spinT; hk?.ev?.('spin'); if (!p.ground && p.vy < -4) p.vy = -4; }
  if (dir && p.dashT <= 0) p.face = dir;
  // 발판에 얹혀 이동
  if (p.on && p.ground) { const nx = p.x + (p.on.dx || 0), ny = p.y + (p.on.dy || 0); if (!overlapTiles(W, nx, p.y, p)) p.x = nx; if (!overlapTiles(W, p.x, ny, p)) p.y = ny; }
  if (inp.dashP && env.abil.dash && p.dashT <= 0 && p.dashCd <= 0 && (p.ground || p.airDash)) {
    p.dashT = K.dashT; p.dashCd = K.dashT + K.dashCd; if (!p.ground) p.airDash = false; p.dashDir = dir || p.face; p.face = p.dashDir; hk?.ev?.('dash');
  }
  if (p.dashT > 0) {
    p.dashT -= dt; p.vx = p.dashDir * K.dash; p.vy = 0;
    if (p.dashT <= 0) { p.vx = p.dashDir * K.run; }
  } else if (p.inNoise) { p.vx = p.dashDir * K.dash; p.vy = 0; }
  else {
    const a = p.ground ? (dir ? K.acc : K.fric) : (dir ? K.airAcc : K.airFric), tv = dir * K.run * (env.mod?.run ?? 1);
    p.vx += cl(tv - p.vx, -a * dt, a * dt);
    const g = (p.vy > 0 ? (p.jumping && !inp.jump ? K.gCut : K.gUp) : K.gDown) * gz;
    p.vy = Math.max(p.vy - g * dt, -K.maxFall * (gz < 1 ? .6 : 1));
  }
  if (p.buf > 0 && p.dashT <= K.dashT * .5) {
    if (p.ground || p.coy > 0) { if (inp.d && p.oneway) { p.drop = .16; p.ground = false; } else { p.vy = K.jump; p.jumping = true; hk?.ev?.('jump'); } p.buf = 0; p.coy = 0; p.ground = false; p.on = null; p.dashT = 0; }
    else if (env.abil.dbl && p.djump) { p.vy = K.djump; p.jumping = true; p.djump = false; p.buf = 0; p.dashT = 0; hk?.ev?.('djump'); }
  }
  p.drop = (p.drop || 0) - dt; p.coy -= dt;
  // 가로 이동
  let dx = (p.vx + (p.ground ? p.conv : 0)) * dt, s;
  let nx = p.x + dx;
  if (overlapTiles(W, nx, p.y, p)) {
    if (p.ground || Math.abs(p.vy) < 3 || p.dashT > 0) for (const up of [.12, .25, .38]) if (!overlapTiles(W, nx, p.y + up, p) && !overlapTiles(W, p.x, p.y + up, p)) { p.y += up; break; }
    if (overlapTiles(W, nx, p.y, p)) { nx = dx > 0 ? Math.floor(nx + PW / 2) - PW / 2 - 1e-3 : Math.ceil(nx - PW / 2) + PW / 2 + 1e-3; if (Math.abs(nx - p.x) > Math.abs(dx) + .02) nx = p.x; p.vx = 0; if (p.dashT > 0) p.dashT = 0; }
  }
  if ((s = overlapEnts(env.sol, nx, p.y)) && !overlapEnts([s], p.x, p.y)) { if (p.dashT > 0) hk?.ram?.(s); nx = p.x; p.vx = 0; }
  p.x = nx;
  p.inNoise = false; { const x0 = Math.floor(p.x - PW / 2), x1 = Math.floor(p.x + PW / 2), y0 = Math.floor(p.y + .01), y1 = Math.floor(p.y + PH - .01); for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (W.at(i, j) === T.NOISE) p.inNoise = true; }
  // 세로 이동
  const wasG = p.ground, pv = p.vy; let ny = p.y + p.vy * dt; p.ground = false; p.oneway = false; const oldOn = p.on; p.on = null; p.conv = 0;
  if (p.vy <= 0) {
    let top = -1, src = null, ow = false;
    if (overlapTiles(W, p.x, ny, p) && !overlapTiles(W, p.x, p.y, p)) top = Math.floor(ny + 1e-4) + 1;
    if (p.drop <= 0) { const j = Math.floor(ny + 1e-4); if (ny <= j + 1 && p.y >= j + 1 - 1e-3) for (const xx of [p.x - PW / 2 + .02, p.x, p.x + PW / 2 - .02]) if (W.at(xx, j) === T.ONEWAY && j + 1 > top) { top = j + 1; ow = true; } }
    for (const q of env.plats) if (p.drop <= 0 && p.x + PW / 2 > q.x && p.x - PW / 2 < q.x + q.w && p.y >= q.y + q.h - .12 - Math.max(0, q.dy) - (oldOn === q ? .3 : 0) && ny <= q.y + q.h + .02 && q.y + q.h > top) { top = q.y + q.h; src = q; ow = true; }
    s = overlapEnts(env.sol, p.x, ny); if (s && !overlapEnts([s], p.x, p.y) && s.y + s.h > top) { top = s.y + s.h; src = s; ow = false; }
    if (top >= 0) {
      ny = top; let b = 0;
      if (src && src.stomp && (pv < -3 || src.type === 'bounce' || src.type === 'bouncepad')) b = hk?.stomp ? hk.stomp(src, inp) : (src.type[0] === 'b' ? K.bounce : inp.jump ? K.stompHi : K.stomp);
      if (b) { p.vy = b; p.jumping = false; p.airDash = p.djump = true; }
      else { p.vy = 0; p.ground = true; p.coy = K.coyote; p.airDash = p.djump = true; p.jumping = false; p.oneway = ow; if (src) { p.on = src; hk?.land?.(src); } if (!wasG) hk?.ev?.('land', { v: -pv });
        const c = W.at(p.x, ny - .5); if (!src) p.conv = c === T.CONV_R ? K.conv : c === T.CONV_L ? -K.conv : 0; }
    }
  } else {
    let blocked = overlapTiles(W, p.x, ny, p);
    if (blocked) for (const n of [.1, -.1, .2, -.2, .32, -.32]) if (!overlapTiles(W, p.x + n, ny, p)) { p.x += n; blocked = false; break; }
    if (blocked) { ny = Math.floor(ny + PH) - PH - 1e-3; if (ny < p.y) ny = p.y; p.vy = 0; }
    s = overlapEnts(env.sol, p.x, ny); if (s && !overlapEnts([s], p.x, p.y)) { hk?.head?.(s); ny = p.y; p.vy = Math.min(p.vy, 0); }
  }
  p.y = ny;
}

// 가시 판정 (조금 너그럽게)
export function hazardTile(W, p) {
  const l = p.x - PW / 2 + .12, r = p.x + PW / 2 - .12;
  for (const xx of [l, p.x, r]) { if (W.at(xx, p.y + .05) === T.SPIKE_U && (p.y % 1) < .62) return true; if (W.at(xx, p.y + PH - .05) === T.SPIKE_D && ((p.y + PH) % 1) > .4) return true; }
  return false;
}
export const laserOn = (e, t) => ((t + e.ph) % (e.on + e.off)) < e.on;
export const laserWarn = (e, t) => { const k = (t + e.ph) % (e.on + e.off); return k > e.on + e.off - .35; };
export function pressY(e, t) { const k = ((t + e.ph) % e.per) / e.per; return k < .12 ? k / .12 : k < .34 ? 1 : k < .72 ? 1 - (k - .34) / .38 : 0; } // 1이면 바닥까지
export const pressBox = (e, t) => { const h = .8 + (e.h - .8) * pressY(e, t); return { x: e.x + .1, y: e.y + e.h - h, w: e.w - .2, h }; };
export function moverPos(e, t) { const k = (1 - Math.cos(t / e.per * Math.PI * 2)) / 2; return [e.x + (e.x2 - e.x) * k, e.y + (e.y2 - e.y) * k]; }

const SIZE = { walker: [1, .85], feedback: [1, .8], dropout: [1.25, 1.15], flutter: [1.1, .7], hiss: [.9, 1], hum: [1.2, 1.2], click: [1, 1], crosstalk: [.8, .8], preecho: [.9, .9], crate: [1, 1], tnt: [1, 1], bounce: [1, 1], bouncepad: [1, 1] };
const ENEMY = new Set(['walker', 'feedback', 'dropout', 'flutter', 'hiss', 'hum', 'click', 'crosstalk', 'preecho']);
const OPEN = new Set(['crosstalk', 'preecho']); // 몸통 판정을 직접 하는 적
const segD = (px, py, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, u = cl(((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - a.x - dx * u, py - a.y - dy * u); };

export class Sim {
  constructor(save) {
    this.W = buildWorld(); this.t = 0; this.events = []; this.shots = []; this.live = [];
    this.save = save || { abil: {}, cells: 4, got: {}, visited: {}, deck: null, time: 0, deaths: 0, reels: 0, bank: 0, kills: 0, rewinds: 0, done: false };
    this.save.mix ??= { own: {}, order: [], cap: 30 }; if (!this.save.mods) { const old = this.save.time > 5; this.save.mods = old ? { map: 1, mixer: 1 } : {}; if (old) { this.save.mix.own.up = 1; this.save.mix.order.push('up'); } } // 예전 저장은 원래 있던 지도와 믹서를 그대로 갖는다
    this.save.codex ??= {}; this.save.seen ??= {}; this.save.used ??= {}; this.save.skill ??= {}; this.save.scarf ??= 0; this.flow = 0; this.flowT = 0; this.hintT = 0; this.mixT = 0; this.mixCur = null; this.echoes = []; // 옛 저장에도 빈 칸을 채워 준다
    this.start = null;
    for (const r of this.W.list) for (const e of r.ents) { this.initEnt(e, r); if (e.type === 'start') this.start = [e.x, e.y]; }
    this.totals = { crates: 0, reels: 0, logs: 0, cells: 0 };
    for (const r of this.W.list) { this.totals.reels += r.reelPos.length; for (const e of r.ents) { if (e.type === 'crate') this.totals.crates++; if (e.type === 'log') this.totals.logs++; if (e.type === 'cell') this.totals.cells++; } }
    this.respawn(true);
  }
  ev(type, d = {}) { this.events.push({ type, ...d }); }
  get abil() { return this.save.abil; }
  get maxHp() { return this.save.cells; }
  histMax() { return K.hist + this.save.scarf * 60; }
  count(type) { let n = 0; for (const r of this.W.list) for (const e of r.ents) if (e.type === type && this.got(e.id)) n++; return n; }
  got(id) { return !!this.save.got[id]; }
  initEnt(e, r) {
    e.room = r; const s = SIZE[e.type]; if (s) { e.w = s[0]; e.h = s[1]; e.x0 ??= e.x; e.y0 ??= e.y; }
    e.x0 ??= e.x; e.y0 ??= e.y; e.t = 0; e.dead = false; e.vx = 0; e.vy = 0; e.dx = 0; e.dy = 0; e.dir = -1; e.st = 0; e.flash = 0;
    if (e.type === 'fall') { e.h = .5; e.state = 0; e.dx = e.dy = 0; } if (e.type === 'mover') { e.h = .5; e.dx = e.dy = 0; }
    if (e.type === 'door') { e.openT = 0; e.k = e.open ? 1 : 0; e.closed = !e.open; }
    e.sat = null; e.g = null; if (r.id && this.save) e.hard = (this.save.skill[e.type] || 0) >= 6; // 충분히 익숙해진 적은 다음부터 하이 바이어스로 나온다
    e.stomp = ['crate', 'tnt', 'bounce', 'bouncepad'].includes(e.type); e.fuse = 0;
    if (e.type === 'boss') this.boss = e;
  }
  resetRoom(r) {
    for (const e of r.ents) { if (ENEMY.has(e.type) || e.type === 'tnt' || e.type === 'fall') { e.x = e.x0; e.y = e.y0; this.initEnt(e, r); } if (e.type === 'switch') e.t = 0; if (e.type === 'arena') { e.on = false; e.wave = -1; e.mobs = []; } }
    for (const e of r.ents) if (e.type === 'door') { e.closed = !e.open; e.openT = 0; }
    this.shots = []; this.live = [];
  }
  respawn(first) {
    const d = this.save.deck, [x, y] = d ? [d.x, d.y] : this.start;
    this.p = newPlayer(x, y); Object.assign(this.p, { hp: this.maxHp, tape: 100, inv: 1, state: 'play', st: 0, safe: [x, y], safeT: 0 });
    this.hist = []; this.slow = 1; this.shots = [];
    this.room = this.W.roomAt(x, y + .5); this.resetRoom(this.room); this.resetBoss(); this.save.visited[this.room.id] = 1;
    if (!first) this.ev('respawn'); this.ev('room', { room: this.room });
  }
  resetBoss() { const b = this.boss; if (!b) return; Object.assign(b, { on: false, hp: 24, max: 24, x: b.x0, y: b.y0, mode: 'sleep', mt: 0, stun: 0, seq: 0, tx: b.x0, ty: b.y0, beam: null, waves: [], dead: !!this.save.done, flash: 0 }); }
  // --- 믹스테이프: 테이프 길이만큼 계속 돌고, 지금 재생 중인 곡의 효과가 강해진다
  has(k) { return !!this.save.mods.mixer && this.save.mix.order.includes(k); }
  playing(k) { return this.mixCur === k; }
  mixLen() { return this.save.mix.order.reduce((n, k) => n + TRACKS[k].len, 0); }
  mixAt(t) { let a = 0; for (const k of this.save.mix.order) { if (t < a + TRACKS[k].len) return k; a += TRACKS[k].len; } return null; }
  mixToggle(k) { const m = this.save.mix, i = m.order.indexOf(k); if (i >= 0) { m.order.splice(i, 1); return 'out'; } if (this.mixLen() + TRACKS[k].len > m.cap) return 'full'; m.order.push(k); return 'in'; }
  stepMix(dt) {
    const m = this.save.mix, p = this.p; if (!m.order.length || !this.save.mods.mixer) { this.mixCur = null; return; } this.mixT = ((this.mixT + dt) % m.cap + m.cap) % m.cap; const k = this.mixAt(this.mixT);
    if (p.state !== 'play') return; if (k !== this.mixCur) {
      if (this.mixCur === 'lull' && !this.mixRew && this.lull && this.lull.n > 0 && p.hp >= this.lull.hp && p.hp < this.maxHp) { p.hp++; this.ev('heal', { why: 'lull' }); }
      this.mixCur = k; this.shield = k === 'cancel'; this.lull = k === 'lull' ? { hp: p.hp, n: 0 } : null; if (k === 'blank' && !this.mixRew && this.abil.rew) { p.tape = Math.min(100, p.tape + 20); } this.ev('track', { k });
    } this.mixRew = false;
  }
  mod() { return { run: this.playing('up') ? 1.22 : this.has('up') ? 1.05 : 1, cd: this.has('echo') ? .4 : 1 }; }
  addFlow(n, k) { if (this.lastFlow === k) n *= .45; this.lastFlow = k; const o = this.flowLv(); this.flow = Math.min(100, this.flow + n); this.flowT = 3.2; const v = this.flowLv(); if (v > o) this.ev('flow', { v }); }
  flowLv() { return Math.floor(this.flow / 25); }
  stepFlow(dt) { if ((this.flowT -= dt) < 0) this.flow = Math.max(0, this.flow - 16 * dt); if (this.flowLv() >= 3 && this.abil.rew) this.p.tape = Math.min(100, this.p.tape + 5 * dt); }
  // 막혔을 때만: 해당 동작을 한 번도 안 썼고 그 자리에서 시간을 보내면 데키의 화면에 버튼이 뜬다
  stepHint(dt) { const u = this.save.used, p = this.p, r = this.room, x = p.x - r.x, near = t => r.ents.find(e => e.type === t && !e.dead && !this.got(e.id) && Math.abs(e.x - p.x) < 2.6 && Math.abs(e.y - p.y) < 3.5); let k = null, w = 4;
    if (!u.move) { k = 'move'; w = 3; } else if (!u.jump && r.id === 'dock' && x > 8) { k = 'jump'; w = 2.5; } else if (!u.spin && near('crate')) { k = 'spin'; w = 3; } else if (this.abil.rew && !u.rew && r.id === 'archive' && u.switch) { k = 'rew'; w = 4; } else if (this.abil.dash && !u.dash && r.id === 'arena') { k = 'dash'; w = 3; } else if (this.abil.dbl && !u.dbl && r.id === 'twin') { k = 'jump'; w = 4; }
    if (k !== this.hintK) { this.hintK = k; this.hintT = 0; } else if (k) this.hintT += dt; this.hint = k && this.hintT > w ? k : null; }
  guard() { if (!this.playing('cancel') || !this.shield) return false; this.shield = false; this.p.inv = 1; this.ev('guard'); return true; }
  echoHit(q) { // 에코: 스핀한 자리에서 한 번 더
    this.ev('echo', { x: q.x, y: q.y + .6 }); const b = { x: q.x - 1.5, y: q.y - .1, w: 3, h: 1.5 };
    for (const e of [...this.room.ents, ...this.live]) { if (e.dead || (e.stomp && this.got(e.id)) || !e.w || !hit(b, e)) continue; if (e.type === 'crate') this.breakCrate(e); else if (e.type === 'tnt') this.arm(e); else if (ENEMY.has(e.type) && e.type !== 'dropout') this.kill(e); }
    const o = this.boss; if (this.room.id === 'boss' && o.on && o.mode === 'slam' && o.k && hit(b, { x: o.x - 1.7, y: o.y - 1.5, w: 3.4, h: 3 })) this.hitBoss(1);
  }
  // --- 메인 스텝
  step(inp, dt = 1 / 60) {
    const p = this.p; this.events.length = 0;
    if (p.state !== 'dead') this.save.time += dt;
    const near = this.room; if (!inp.rew) this.rewReady = true;
    if (p.state === 'cut') { this.t += dt; p.st -= dt; if (p.st <= 0) p.state = 'play'; return; }
    if (p.state === 'dead') { p.st -= dt; if (p.st <= 0) this.respawn(); return; }
    if (p.state === 'dying' || p.state === 'hazard') {
      p.st -= dt;
      if (inp.rew && this.canRew()) { this.startRew(); return; }
      if (p.st <= 0) {
        if (p.state === 'dying') { p.state = 'dead'; p.st = 1; this.save.deaths++; this.ev('dead'); }
        else { [p.x, p.y] = p.safe; Object.assign(p, { vx: 0, vy: 0, dashT: 0, spinT: 0, state: 'play', inv: 1.1, inNoise: false, on: null }); this.hist = []; this.ev('safe'); }
      }
      return;
    }
    if (p.state === 'rew') return this.stepRew(inp, dt);
    this.t += dt;
    if (inp.rew && this.canRew() && this.hist.length > 12) { this.startRew(); return; }
    this.updateMovers(near, dt);
    this.stepFlow(dt); this.stepHint(dt); if (inp.l || inp.r) this.save.used.move = 1; this.stepMix(dt); for (const q of this.echoes) if ((q.t -= dt) <= 0) this.echoHit(q); this.echoes = this.echoes.filter(q => q.t > 0);
    const env = { W: this.W, abil: this.abil, mod: this.mod(), sol: this.solids(near), plats: this.plats(near) };
    const hk = {
      ev: (t, d) => { this.ev(t, d); if (t === 'jump') this.save.used.jump = 1; if (t === 'spin') this.save.used.spin = 1; if (t === 'djump') { this.save.used.dbl = 1; this.addFlow(5, 'djump'); } if (t === 'dash') { this.mixT += 1; this.save.used.dash = 1; this.addFlow(6, 'dash'); } if (t === 'spin' && this.playing('echo')) this.echoes.push({ t: .35, x: p.x, y: p.y }); }, stomp: (s, i) => this.stompCrate(s, i),
      head: s => { if (s.type === 'crate') this.breakCrate(s); else if (s.type === 'tnt') this.arm(s); },
      land: s => { if (s.type === 'fall' && s.state === 0) { s.state = 1; s.t = .55; this.ev('crack', { x: s.x, y: s.y }); } }, ram: s => { if (s.type === 'crate') this.breakCrate(s); },
    };
    movePlayer(env, p, inp, dt, hk);
    p.inv -= dt; if (p.tape < K.regenTo && this.abil.rew) p.tape = Math.min(K.regenTo, p.tape + K.regen * dt);
    // 방 이동
    const r = this.W.roomAt(p.x, p.y + .5);
    if (r && r !== this.room) { this.room = r; this.resetRoom(r); const fresh = !this.save.visited[r.id]; this.save.visited[r.id] = 1; this.ev('room', { room: r, fresh }); this.save.hard ??= {}; for (const e of r.ents) if (e.hard && !e.dead && !this.save.hard[e.type]) { this.save.hard[e.type] = 1; this.ev('hard', { kind: e.type }); break; } }
    if (p.ground && !p.on && !p.oneway) { p.safeT += dt; const c = this.W.at(p.x, p.y - .5); if (p.safeT > .12 && c === T.SOLID && this.W.at(p.x - .8, p.y - .5) === T.SOLID && this.W.at(p.x + .8, p.y - .5) === T.SOLID && !this.dangerAt(p.x, p.y)) p.safe = [p.x, p.y]; } else p.safeT = 0;
    this.stepEnts(this.room, dt, inp);
    if (p.state === 'play' && hazardTile(this.W, p)) this.hazard('spike');
    if (p.state === 'play') { this.hist.push([p.x, p.y, p.vx, p.vy, p.face, p.hp, p.ground, this.flow]); if (this.hist.length > this.histMax()) this.hist.shift(); }
  }
  dangerAt(x, y) { const b = { x: x - .8, y, w: 1.6, h: PH }; return this.room.ents.some(e => (e.type === 'laser' && hit(b, { x: e.x, y: e.y, w: 1, h: e.h })) || (e.type === 'press' && hit(b, { x: e.x, y: e.y, w: e.w, h: e.h })) || (ENEMY.has(e.type) && !e.dead && hit({ ...b, x: x - 2, w: 4 }, e))); }
  solids(r) { const o = []; for (const e of r.ents) { if (e.dead) continue; if (e.stomp && !this.got(e.id)) o.push(e); else if (e.type === 'door' && e.closed) o.push(e); } return o; }
  plats(r) { return r.ents.filter(e => e.type === 'mover' || (e.type === 'fall' && e.state < 2)); }
  updateMovers(r, dt) {
    for (const e of r.ents) {
      if (e.type === 'mover') { const [x, y] = moverPos(e.m ??= { x: e.x0, y: e.y0, x2: e.x2, y2: e.y2, per: e.per }, this.t); e.dx = x - e.x; e.dy = y - e.y; if (Math.abs(e.dx) > 1) e.dx = 0; if (Math.abs(e.dy) > 1) e.dy = 0; e.x = x; e.y = y; }
      if (e.type === 'fall') { e.dx = e.dy = 0; if (e.state === 1 && (e.t -= dt) <= 0) { e.state = 2; e.t = 2.2; this.ev('fall', { x: e.x, y: e.y }); } else if (e.state === 2) { e.vy -= 40 * dt; e.y += e.vy * dt; if ((e.t -= dt) <= 0) { e.state = 0; e.vy = 0; e.y = e.y0; this.ev('back', { x: e.x, y: e.y }); } } }
    }
  }
  // --- 되감기
  canRew() { return this.abil.rew && this.rewReady !== false && this.hist.length > 4 && this.p.tape >= 14; }
  startRew() { const p = this.p; this.rewReady = false; p.state = 'rew'; p.tape -= K.rewBase; p.spinT = p.dashT = 0; this.rewAcc = 0; this.rewT = 0; this.rewBack = 0; this.rewMax = this.hist.length; this.save.rewinds++; this.save.used.rew = 1; this.ev('rewStart'); }
  stepRew(inp, dt) {
    const p = this.p; this.rewT += dt; const sp = K.rewSlow + (K.rewFast - K.rewSlow) * cl((this.rewT - .5) / .7, 0, 1), wdt = dt * sp / K.rewWorld; this.t += wdt; this.updateMovers(this.room, wdt); this.stepEnts(this.room, wdt, inp, true);
    this.rewAcc += sp; let h = null; while (this.rewAcc >= 1 && this.hist.length) { h = this.hist.pop(); this.rewAcc--; this.rewBack++; this.mixT -= 1 / 60; this.mixRew = true; p.tape -= K.rewCost / 60; }
    if (h) { [p.x, p.y, p.vx, p.vy, p.face, , p.ground] = h; if (h[5] > p.hp) p.hp = h[5]; if (h[7] > this.flow) this.flow = h[7]; this.flowT = 2.5; }
    const r = this.W.roomAt(p.x, p.y + .5); if (r && r !== this.room) { this.room = r; this.resetRoom(r); this.ev('room', { room: r }); }
    const stuck = overlapEnts(this.solids(this.room), p.x, p.y) || overlapTiles(this.W, p.x, p.y, p) || hazardTile(this.W, p);
    if (this.hist.length < 2 || ((!inp.rew || p.tape <= 0) && !stuck)) {
      if (p.hp <= 0) p.hp = 1;
      p.tape = Math.max(0, p.tape); p.state = 'play'; p.vx *= .4; p.vy = Math.max(-2, Math.min(p.vy, 6)); p.inv = .7; p.airDash = p.djump = true; p.jumping = false; p.on = null; this.ev('rewEnd');
    }
  }
  // --- 피해
  hurt(sx, n = 1, by) { const p = this.p; if (p.inv > 0 || p.state !== 'play' || p.dashT > 0 || p.inNoise) return false; if (this.guard()) return false; this.flow = 0; if (by && this.save.skill[by]) this.save.skill[by] = Math.max(0, this.save.skill[by] - 3); p.hp -= n; p.inv = this.has('cancel') ? 1.7 : 1.3; p.vx = (p.x < sx ? -1 : 1) * 9; p.vy = 9; p.ground = false; p.spinT = 0; this.ev('hurt'); if (p.hp <= 0) this.die(); return true; }
  hazard(why) { const p = this.p; if (p.state !== 'play') return; if (why !== 'spike' && (p.inv > 0 || p.dashT > 0 || p.inNoise)) return; if (!this.guard()) { this.flow = 0; p.hp--; this.ev('hurt', { hz: 1 }); if (p.hp <= 0) return this.die(); } else if (why !== 'spike') return; p.state = 'hazard'; p.st = this.canRew() ? .5 : .3; }
  die() { const p = this.p; p.state = 'dying'; p.st = this.canRew() ? 1.25 : .5; this.ev('dying', { can: this.canRew() }); }
  // --- 상자
  breakCrate(c) { if (this.got(c.id)) return; this.save.got[c.id] = 1; const n = 2 + (Math.abs(Math.floor(c.x * 7 + c.y * 3)) % 3); this.ev('crate', { x: c.x + .5, y: c.y + .5 }); this.gain(n, c.x + .5, c.y + .6); this.addFlow(5, 'crate'); }
  dropCrate(c, r, dt) { // 받침이 사라진 상자는 떨어진다
    const on = W => W !== T.AIR && W !== T.SPIKE_U && W !== T.SPIKE_D && W !== T.NOISE, y0 = c.y; let floor = on(this.W.at(c.x + .5, c.y - .02)) ? Math.floor(c.y - .02) + 1 : -1e9;
    for (const q of r.ents) if (q !== c && q.stomp && !q.dead && !this.got(q.id) && Math.abs(q.x - c.x) < .9 && q.y < c.y - .4) floor = Math.max(floor, q.y + 1);
    if (c.y <= floor + .001) { c.y = Math.max(c.y, floor); c.vy = 0; c.dy = 0; return; }
    c.vy = Math.max(-16, c.vy - 50 * dt); let ny = c.y + c.vy * dt; if (on(this.W.at(c.x + .5, ny))) ny = Math.floor(ny) + 1; if (ny <= floor) { ny = floor; c.vy = 0; } c.y = ny; c.dy = c.y - y0; if (c.vy === 0) this.ev('land', { v: 6 });
  }
  arm(c) { if (!c.fuse && !c.dead) { c.fuse = 3; this.ev('beep', { x: c.x, y: c.y, n: 3 }); } }
  stompCrate(s, inp) {
    if (s.type === 'crate') { this.breakCrate(s); return inp.jump ? K.stompHi : K.stomp; }
    if (s.type === 'tnt') { this.arm(s); return inp.jump ? K.stompHi : K.stomp; }
    s.sq = 1; this.ev('boing', { x: s.x + .5, y: s.y + 1 }); return K.bounce;
  }
  explode(c) {
    if (c.dead) return; c.dead = true; c.fuse = 0; const x = c.x + .5, y = c.y + .5; this.ev('boom', { x, y });
    for (const e of [...this.room.ents, ...this.live]) { if (e === c || e.dead || this.got(e.id)) continue; const d = Math.hypot((e.x + (e.w || 1) / 2) - x, (e.y + (e.h || 1) / 2) - y); if (d > 2.7) continue; if (e.type === 'crate') this.breakCrate(e); else if (e.type === 'tnt') { e.fuse = Math.min(e.fuse || 9, .12); } else if (ENEMY.has(e.type)) this.kill(e); }
    const p = this.p; if (Math.hypot(p.x - x, p.y + .6 - y) < 2.4) this.hurt(x);
    const b = this.boss; if (this.room.id === 'boss' && b.on && Math.hypot(b.x - x, b.y - y) < 4) this.hitBoss(2);
  }
  gain(n, x, y) { const s = this.save, p = this.p; s.reels += n; s.bank += n; p.tape = Math.min(100, p.tape + n * 1.6); this.ev('reel', { n, x, y }); const per = this.has('lull') ? 32 : K.reelsPerCell; if (s.bank >= per) { s.bank -= per; if (p.hp < this.maxHp && p.hp > 0) { p.hp++; this.ev('heal'); } } }
  kill(e) { if (e.dead) return; e.dead = true; this.save.kills++; this.p.tape = Math.min(100, this.p.tape + 10); this.ev('kill', { x: e.x + e.w / 2, y: e.y + e.h / 2, kind: e.type }); this.gain(this.playing('magnet') ? 4 : 2, e.x + e.w / 2, e.y + .5); if (e.hard) this.gain(3, e.x, e.y); if (this.lull) this.lull.n++; this.save.skill[e.type] = (this.save.skill[e.type] || 0) + 1; this.addFlow(24, 'kill' + e.type); this.note(e.type); }
  note(type) { const c = this.save.codex, n = c[type] = (c[type] || 0) + 1; if (this.save.mods.scope && (n === 1 || n === 5)) this.ev('codex', { kind: type, n }); }
  spinR() { return this.playing('bass') ? 1.45 : this.has('bass') ? 1.1 : 1; }
  spinBox() { const p = this.p; const s = this.spinR(); return p.spinT > 0 ? { x: p.x - 1.25 * s, y: p.y - .1, w: 2.5 * s, h: 1.45 + (s - 1) * .5 } : null; }

  stepEnts(r, dt, inp, ghost) {
    const p = this.p, pb = box(p), sb = ghost ? null : this.spinBox(), W = this.W;
    const mg = this.playing('magnet') ? 4.2 : this.has('magnet') ? 1.9 : 1;
    if (!ghost) for (const q of r.reelPos) if (!this.got(q.id) && Math.abs(q.x - p.x) < .8 * mg && Math.abs(q.y - p.y - .6) < mg) { this.save.got[q.id] = 1; this.gain(1, q.x, q.y); }
    for (const e of [...r.ents, ...this.live]) {
      if (e.dead || (e.stomp && this.got(e.id))) continue;
      e.flash -= dt; if (e.sq > 0) e.sq -= dt * 4;
      if (e.type === 'crate' || e.type === 'tnt') this.dropCrate(e, r, dt);
      switch (e.type) {
        case 'crate': if (sb && hit(sb, e)) this.breakCrate(e); break;
        case 'tnt': if (sb && hit(sb, e) && !e.fuse) this.explode(e); if (e.fuse > 0) { const o = Math.ceil(e.fuse); e.fuse -= dt; if (e.fuse <= 0) this.explode(e); else if (Math.ceil(e.fuse) !== o) this.ev('beep', { x: e.x, y: e.y, n: Math.ceil(e.fuse) }); } break;
        case 'laser': if (!ghost && laserOn(e, this.t) && hit({ x: e.x + .36, y: e.y, w: .28, h: e.h }, pb)) this.hazard('laser'); break;
        case 'press': { const k = pressY(e, this.t); if (k >= 1 && !e.dn) { e.dn = 1; this.ev('press', { x: e.x + 1, y: e.y }); } if (k < .5) e.dn = 0; if (!ghost && hit(pressBox(e, this.t), pb)) this.hazard('press'); break; }
        case 'door': if (e.openT > 0) { e.openT -= dt; if (e.openT <= 0) { if (hit(pb, e)) e.openT = .05; else { e.closed = true; this.ev('doorClose', { x: e.x, y: e.y }); } } } break;
        case 'switch': { e.t -= dt; if (sb && hit(sb, { x: e.x, y: e.y, w: .9, h: 1.4 }) && e.t <= 0) { const d = r.ents.find(q => q.type === 'door' && q.id === e.door || q.id === r.id + ':' + e.door) || r.ents.find(q => q.type === 'door'); d.closed = false; d.openT = e.time; e.t = e.time; this.save.used.switch = 1; this.ev('switch', { x: e.x, y: e.y, time: e.time }); } break; }
        case 'ability': if (!this.abil[e.a] && (!e.arena || this.save.got['arena:' + e.arena]) && Math.abs(p.x - e.x - .5) < 1 && Math.abs(p.y - e.y) < 1.6 && !ghost) { this.abil[e.a] = 1; this.hist = []; p.state = 'cut'; p.st = .4; p.vx = 0; p.tape = 100; this.ev('ability', { a: e.a, x: e.x + .5, y: e.y + 1 }); } break;
        case 'log': case 'cell': case 'track': case 'spool': case 'mod': case 'scarf': if (!this.got(e.id) && Math.abs(p.x - e.x - .4) < .9 && Math.abs(p.y - e.y) < 1.3 && !ghost) { this.save.got[e.id] = 1; if (e.type === 'cell') { this.save.cells++; p.hp = this.maxHp; } if (e.type === 'track') { this.save.mix.own[e.k] = 1; this.mixToggle(e.k); } if (e.type === 'spool') this.save.mix.cap += 15; if (e.type === 'scarf') this.save.scarf++; if (e.type === 'mod') { this.save.mods[e.k] = 1; if (e.k === 'mixer') { this.save.mix.own.up = 1; if (!this.has('up')) this.mixToggle('up'); } } this.ev(e.type === 'track' ? 'gotTrack' : e.type, { n: e.n, k: e.k, x: e.x + .4, y: e.y + .6 }); } break;
        case 'deck': e.near = Math.abs(p.x - e.x - 1) < 1.8 && Math.abs(p.y - e.y) < 1.5 && !(this.boss.on && r.id === 'boss'); if (e.near && !ghost && inp.useP && p.ground) { this.save.deck = { x: e.x + 1, y: e.y, room: r.id }; p.hp = this.maxHp; p.tape = 100; for (const q of this.W.list) if (q !== r) this.resetRoom(q); p.state = 'cut'; p.st = .9; p.vx = 0; this.ev('deck', { x: e.x + 1, y: e.y + 1 }); } break;
        case 'arena': this.stepArena(e, r, pb); break;
        case 'boss': this.stepBoss(e, dt, pb, sb, ghost); break;
        default: if (ENEMY.has(e.type)) this.stepEnemy(e, dt, pb, sb, ghost);
      }
      if (p.state !== 'play' && p.state !== 'rew') return;
    }
    for (const s of this.shots) {
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; if (W.at(s.x, s.y) === T.SOLID) s.life = 0;
      if (sb && !s.ref && Math.hypot(s.x - p.x, s.y - p.y - .6) < 1.6) { const b = this.boss, toB = this.room.id === 'boss' && b.on; const tx = toB ? b.x : s.ox, ty = toB ? b.y : s.oy, d = Math.hypot(tx - s.x, ty - s.y) || 1; s.vx = (tx - s.x) / d * 17; s.vy = (ty - s.y) / d * 17; s.ref = 1; s.life = 2; this.addFlow(24, 'deflect'); this.ev('deflect', { x: s.x, y: s.y }); }
      else if (!s.ref && !ghost && hit({ x: s.x - .25, y: s.y - .25, w: .5, h: .5 }, pb)) { if (this.hurt(s.x)) s.life = 0; }
      if (s.ref) { for (const e of [...r.ents, ...this.live]) if (ENEMY.has(e.type) && !e.dead && hit({ x: s.x - .4, y: s.y - .4, w: .8, h: .8 }, e)) { this.kill(e); s.life = 0; } const b = this.boss; if (this.room.id === 'boss' && b.on && Math.hypot(s.x - b.x, s.y - b.y) < 2) { this.hitBoss(1); s.life = 0; } }
      if (s.life <= 0) this.ev('pop', { x: s.x, y: s.y });
    }
    this.shots = this.shots.filter(s => s.life > 0);
  }
  shoot(x, y, vx, vy) { this.shots.push({ x, y, vx, vy, ox: x, oy: y, life: 5, id: Math.random() }); this.ev('shot', { x, y }); }
  stepEnemy(e, dt, pb, sb, ghost) {
    const p = this.p, W = this.W; if (e.hard) dt *= 1.35; e.t += dt; if (OPEN.has(e.type)) return this.stepOpen(e, dt, pb, sb, ghost);
    if (e.kb) { e.x += e.kb * dt; e.kb *= .86; if (Math.abs(e.kb) < .5) e.kb = 0; if (W.at(e.x + (e.kb > 0 ? e.w : 0), e.y + .3) === T.SOLID) { e.x -= e.kb * dt; e.kb = 0; } }
    const walk = v => { if (e.still) { e.dir = p.x < e.x ? -1 : 1; return; } const nx = e.x + e.dir * v * dt, fx = e.dir > 0 ? nx + e.w : nx; const g = W.at(fx, e.y - .5); if (W.at(fx, e.y + .3) !== T.AIR || !(g === T.SOLID || g === T.CONV_L || g === T.CONV_R) || this.solids(e.room).some(s => hit({ x: nx, y: e.y + .1, w: e.w, h: .5 }, s))) { e.dir *= -1; e.rush = 0; } else e.x = nx; };
    if (e.type === 'walker') walk(2.1);
    else if (e.type === 'feedback') { walk(1.5); e.up = 1; }
    else if (e.type === 'dropout') { const dx = p.x - (e.x + e.w / 2), see = Math.abs(p.y - e.y) < 2 && Math.abs(dx) < 9; if (!e.rush && see && e.t > 1.2) { e.rush = 1; e.t = 0; e.dir = Math.sign(dx) || 1; this.ev('growl', { x: e.x, y: e.y }); } if (e.rush === 1) { if (e.t > .45) { e.rush = 2; e.t = 0; } } else if (e.rush === 2) { walk(7.4); if (e.t > 1.1) { e.rush = 0; e.t = 0; } } else walk(1.3); }
    else if (e.type === 'flutter') {
      const cx = e.x + e.w / 2, cy = e.y + e.h / 2, dx = p.x - cx, dy = p.y + .6 - cy;
      if (e.st === 0) { e.x += (e.x0 - e.x) * 2 * dt; e.y += (e.y0 + Math.sin(e.t * 3) * .4 - e.y) * 4 * dt; if (e.t > 1 && Math.hypot(dx, dy) < 7.5 && dy < 1) { e.st = 1; e.t = 0; this.ev('screech', { x: e.x, y: e.y }); } }
      else if (e.st === 1) { e.x -= Math.sign(dx) * 1.2 * dt; e.y += 1.4 * dt; if (e.t > .42) { const d = Math.hypot(dx, dy) || 1; e.vx = dx / d * 11; e.vy = dy / d * 11; e.st = 2; e.t = 0; } }
      else { const nx = e.x + e.vx * dt, ny = e.y + e.vy * dt; if (W.at(nx + e.w / 2, ny + e.h / 2) === T.AIR) { e.x = nx; e.y = ny; } e.vx *= .985; e.vy += 14 * dt * (e.vy < 6 ? 1 : 0); if (e.t > .85) { e.st = 0; e.t = 0; } }
      e.dir = dx < 0 ? -1 : 1;
    } else if (e.type === 'hiss') { const cx = e.x + .45, cy = e.y + .6, d = Math.hypot(p.x - cx, p.y + .6 - cy); e.dir = p.x < cx ? -1 : 1; if (d < 14 && e.t > 1.9) { e.t = 0; const q = 7 / d; this.shoot(cx + e.dir * .5, cy, (p.x - cx) * q, (p.y + .6 - cy) * q); } }
    else if (e.type === 'hum') { // 끌어당기는 전자석. 인력을 이용하면 먼 곳까지 닿는다
      e.y = e.y0 + Math.sin(e.t * 1.6) * .25; const dx = e.x + .6 - p.x, dy = e.y + .6 - p.y - .6, d = Math.hypot(dx, dy) || 1; e.pull = d < 6.5 ? 1 - d / 6.5 : 0; if (e.pull > 0 && !ghost && p.dashT <= 0) { if (p.ground) { const nx = p.x + dx / d * 1.7 * dt; if (!overlapTiles(W, nx, p.y, p)) p.x = nx; } else { p.vx += dx / d * 30 * dt; p.vy += dy / d * 26 * dt; } } }
    else if (e.type === 'click') { const per = 1.15; e.k = Math.floor(e.t / per) % 2; e.ph = (e.t % per) / per; if (e.k !== e.lk) { e.lk = e.k; e.x = e.k ? e.room.x + e.x2 : e.x0; e.y = e.k ? e.room.y + e.y2 : e.y0; if (!ghost && Math.hypot(e.x - p.x, e.y - p.y) < 13) this.ev('clickOn', { x: e.x + .5, y: e.y + .5 }); } if (e.ph < .12) return; }
    if (ghost) return;
    if (sb && hit(sb, e)) {
      if (e.type === 'dropout' && !this.playing('bass')) { if (e.flash <= 0) { e.flash = .3; e.kb = (e.x + e.w / 2 > p.x ? 1 : -1) * 11; e.rush = 0; e.t = 0; p.vx = -Math.sign(e.kb) * 6; this.ev('clang', { x: e.x + .5, y: e.y + .6 }); } }
      else return this.kill(e);
    }
    if (hit({ x: e.x + .1, y: e.y + .05, w: e.w - .2, h: e.h - .1 }, pb)) {
      const above = p.vy < -1 && p.y > e.y + e.h * .35;
      if (above && e.type !== 'feedback') { p.vy = this.jumpHeld ? K.stompHi : K.stomp; p.jumping = false; p.airDash = p.djump = true; p.inv = Math.max(p.inv, .15); this.ev('stomp', { x: p.x, y: p.y }); this.kill(e); }
      else this.hurt(e.x + e.w / 2, 1, e.type);
    }
  }
  // 안테나 외벽의 적
  stepOpen(e, dt, pb, sb, ghost) {
    const p = this.p; if (e.type === 'crosstalk') { // 신호로 이어진 위성 한 쌍. 하나만 부숴도 끊긴다
      const R = 2.5, a = e.t * 1.1, c = { x: e.x0 + .4, y: e.y0 + .4 }; e.sat = [0, 1].map(i => ({ x: c.x + Math.cos(a + i * Math.PI) * R, y: c.y + Math.sin(a + i * Math.PI) * R })); if (ghost) return;
      for (const s of e.sat) { const b = { x: s.x - .45, y: s.y - .45, w: .9, h: .9 }; if (sb && hit(sb, b)) return this.cut(e, s); if (hit(b, pb)) { if (p.vy < -1 && p.y > s.y - .05) { p.vy = this.jumpHeld ? K.stompHi : K.stomp; p.jumping = false; p.airDash = p.djump = true; p.inv = Math.max(p.inv, .3); this.ev('stomp', { x: p.x, y: p.y }); return this.cut(e, s); } return this.hurt(s.x, 1, e.type); } }
      if (segD(p.x, p.y + .6, e.sat[0], e.sat[1]) < .42) this.hurt(c.x, 1, e.type); return;
    }
    // 프리에코: 유령이 먼저 지나가고, 같은 길로 실체가 온다
    const G = 1.0, W2 = .45, T2 = .8; e.st ||= 0; if (e.st === 0) { e.real = e.ghost = null; if (e.t > 1.5 && Math.hypot(p.x - e.x0, p.y - e.y0) < 15 && !ghost) { const s = p.x > e.x0 ? -1 : 1; e.g = { x0: p.x + s * 11, y0: p.y + 9, x1: p.x - s * 5, y1: p.y - 3.4 }; e.st = 1; e.t = 0; this.ev('ghost', { x: p.x, y: p.y }); } return; }
    const at = u => ({ x: e.g.x0 + (e.g.x1 - e.g.x0) * u, y: e.g.y0 + (e.g.y1 - e.g.y0) * u }); e.ghost = e.t < G ? at(e.t / G) : null; e.real = null; const u = (e.t - G - W2) / T2; if (u >= 0 && u < 1) { e.real = at(u); if (!e.snd) { e.snd = 1; this.ev('comet', { x: e.real.x, y: e.real.y }); } } if (u >= 1) { e.st = 0; e.t = 0; e.snd = 0; return; }
    if (!e.real || ghost) return; const b = { x: e.real.x - .45, y: e.real.y - .45, w: .9, h: .9 }; if (sb && hit(sb, b)) return this.cut(e, e.real); if (hit(b, pb)) this.hurt(e.real.x + (e.g.x0 - e.g.x1), 1, e.type);
  }
  cut(e, s) { e.x = s.x - e.w / 2; e.y = s.y - e.h / 2; this.kill(e); }
  stepArena(a, r, pb) {
    if (this.save.got['arena:' + a.id]) return; const door = r.ents.filter(q => q.type === 'door'), p = this.p;
    if (!a.on) { if (p.x > r.x + a.x1 && p.x < r.x + a.x2 && p.ground) { a.on = true; a.wave = -1; a.mobs = []; door.forEach(d => { d.closed = true; d.openT = 0; }); this.ev('lock'); } return; }
    if (a.mobs.every(m => m.dead)) {
      a.wave++; if (a.wave >= a.waves.length) { this.save.got['arena:' + a.id] = 1; a.on = false; this.live = []; door.forEach(d => { d.closed = false; }); this.ev('unlock'); return; }
      a.mobs = a.waves[a.wave].map(([type, x, y], i) => { const m = { type, x: r.x + x, y: r.y + y, id: 'w' + a.wave + i }; this.initEnt(m, r); m.t = 0; return m; }); this.live = a.mobs; for (const m of a.mobs) this.ev('spawn', { x: m.x + .5, y: m.y + .5 }); this.p.inv = Math.max(this.p.inv, .5);
    }
  }
  // --- 보스: 소거 헤드 NULL
  hitBoss(n) { const b = this.boss; if (b.flash > 0 || b.dead || !b.on) return; b.hp -= n; b.flash = .28; this.ev('bossHit', { x: b.x, y: b.y }); this.p.tape = Math.min(100, this.p.tape + 5); if (b.hp <= 0) { b.dead = true; b.on = false; this.live = []; this.shots = []; this.save.done = true; this.save.codex.boss = (this.save.codex.boss || 0) + 1; b.beam = null; b.waves = []; this.ev('bossDead', { x: b.x, y: b.y }); this.p.state = 'cut'; this.p.st = 3.5; } }
  stepBoss(b, dt, pb, sb, ghost) {
    const p = this.p, R = b.room, L0 = R.x + 1, R0 = R.x + 29, F = R.y + 3;
    if (b.dead) return; if (!b.on) { if (p.x < R.x + 24 && p.ground) { b.on = true; b.mode = 'intro'; b.mt = 0; const d = R.ents.find(e => e.type === 'door'); d.closed = true; this.hist = []; this.save.seen.boss = 1; this.ev('bossStart'); } return; }
    b.mt += dt; const ph = b.hp > 16 ? 0 : b.hp > 8 ? 1 : 2, go = m => { b.mode = m; b.mt = 0; b.k = 0; }, sp = [1, 1.2, 1.4][ph]; b.phase = ph;
    const fly = (x, y, v) => { b.x += (x - b.x) * Math.min(1, v * dt); b.y += (y - b.y) * Math.min(1, v * dt); };
    if (b.mode === 'intro') { fly(R.x + 15, F + 7, 2); if (b.mt > 2) go('idle'); }
    else if (b.mode === 'idle') { fly(cl(p.x, L0 + 4, R0 - 4) + Math.sin(this.t * 1.7) * 3, F + 7 + Math.sin(this.t * 3) * .4, 1.6 * sp); if (b.mt > 1.1 / sp) { const seq = [['slam', 'orbs', 'slam', 'beam'], ['orbs', 'slam', 'slam', 'beam', 'bombs'], ['slam', 'slam', 'beam', 'orbs', 'slam', 'bombs']][ph]; go(seq[b.seq++ % seq.length]); if (b.mode === 'beam') { b.dir = p.x > R.x + 15 ? 1 : -1; this.ev('charge'); } if (b.mode === 'slam') this.ev('charge'); } }
    else if (b.mode === 'slam') { const w = .75 / sp; if (b.mt < w) { fly(cl(p.x, L0 + 2, R0 - 2), F + 8, 7); b.sx = b.x; } else if (b.mt < w + .16) { } else if (!b.k) { b.y -= 38 * dt; if (b.y <= F + 1.6) { b.y = F + 1.6; b.k = 1; b.mt = 10; b.waves.push({ x: b.x, d: 1 }, { x: b.x, d: -1 }); this.ev('slam', { x: b.x, y: F }); } } else if (b.mt > 10 + 1.55 / Math.sqrt(sp)) go('idle'); }
    else if (b.mode === 'orbs') { fly(R.x + 15 + Math.sin(this.t * 1.2) * 6, F + 6.5, 2.5); const n = 3 + ph * 2, gap = .52 / sp; if (b.k < n && b.mt > .5 + b.k * gap) { b.k++; const d = Math.hypot(p.x - b.x, p.y + .6 - b.y) || 1; this.shoot(b.x, b.y - 1, (p.x - b.x) / d * 8 * sp, (p.y + .6 - b.y) / d * 8 * sp); } if (b.mt > .5 + n * gap + .8) go('idle'); }
    else if (b.mode === 'beam') { const w = .95 / sp, dur = 2.5 / sp, sx = b.dir > 0 ? L0 + 1 : R0 - 1; if (b.mt < w) { fly(sx, F + 8, 8); b.beam = { x: b.x, k: 0 }; } else { const k = (b.mt - w) / dur; b.x = sx + (R0 - L0 - 2) * b.dir * k; b.y = F + 8; b.beam = { x: b.x, k: 1 }; if (!b.k) { b.k = 1; this.ev('beam'); } if (!ghost && Math.abs(p.x - b.x) < .8 && p.y < b.y) this.hurt(b.x); if (k >= 1) { b.beam = null; go('idle'); } } }
    else if (b.mode === 'bombs') { fly(cl(p.x, L0 + 4, R0 - 4), F + 7.5, 2.4); if (b.k < 2 + ph && b.mt > .4 + b.k * .55) { b.k++; const c = { type: 'bomb', x: b.x, y: b.y - 1, vy: 0, dead: false, fuse: 2.1, id: 'b' + Math.random(), w: .9, h: .9, flash: 0 }; b.bombs = (b.bombs || []).filter(q => !q.dead); b.bombs.push(c); this.ev('drop', { x: b.x, y: b.y }); } if (b.mt > 2.6 + ph * .5) go('idle'); }
    if (b.mode !== 'beam') b.beam = null;
    for (const c of b.bombs || []) { if (c.dead) continue; if (!c.ref) { c.vy -= 45 * dt; c.y = Math.max(F, c.y + c.vy * dt); if (c.y === F) { c.vy = c.vy < -8 ? -c.vy * .35 : 0; } const o = Math.ceil(c.fuse * 3); c.fuse -= dt; if (Math.ceil(c.fuse * 3) !== o) this.ev('beep', { x: c.x, y: c.y, n: 2 }); if (sb && Math.hypot(c.x - p.x, c.y - p.y) < 1.9) { c.ref = 1; this.ev('deflect', { x: c.x, y: c.y }); } } else { const d = Math.hypot(b.x - c.x, b.y - c.y) || 1; c.x += (b.x - c.x) / d * 20 * dt; c.y += (b.y - c.y) / d * 20 * dt; if (d < 1.8) { c.dead = true; this.ev('boom', { x: c.x, y: c.y }); this.hitBoss(3); continue; } } if (c.fuse <= 0) { c.dead = true; this.ev('boom', { x: c.x, y: c.y + .4 }); if (Math.hypot(p.x - c.x, p.y + .6 - c.y) < 2.2) this.hurt(c.x); } }
    for (const w of b.waves) { w.x += w.d * 9.5 * sp * dt; if (!ghost && Math.abs(w.x - p.x) < .5 && p.y < F + .75) this.hurt(w.x); } b.waves = b.waves.filter(w => w.x > L0 && w.x < R0);
    if (ghost || b.dead) return; const stuck = b.mode === 'slam' && b.k, bb = { x: b.x - 1.7, y: b.y - 1.5, w: 3.4, h: 3 };
    if (stuck && sb && hit(sb, bb)) this.hitBoss(2);
    else if (hit(bb, pb)) { if (p.vy < -1 && p.y > b.y + .3) { p.vy = this.jumpHeld ? K.stompHi : K.stomp + 2; p.airDash = p.djump = true; p.inv = Math.max(p.inv, .25); this.ev('stomp', { x: p.x, y: p.y }); if (stuck) this.hitBoss(2); } else if (!stuck) this.hurt(b.x); }
  }
}
