/**
 * 세계 검사: npm run world [-- 방 이름... | --all]
 * 1) 방마다 문과 물건 사이를 실제로 움직여 본다. 바뀐 방만 다시 계산하고 결과를 world-matrix.json에 남긴다.
 * 2) 그 결과로 처음부터 끝까지 진행되는지, 세 구역을 어느 순서로든 갈 수 있는지, 갇히는 곳이 없는지 본다.
 */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import type { AbilityId, Ent, Room } from '../src/engine/types.ts';
import { thingOf } from '../src/things/index.ts';
import { buildWorld } from '../src/world/build.ts';
import { LINKS, POWER } from '../src/world/map.ts';
import { type Abil, RoomSolver, type Target } from './solve.ts';

const FILE = fileURLToPath(new URL('./world-matrix.json', import.meta.url));
/** 능력이 늘어나는 단계. 이동에 영향을 주는 것만 */
const LEVELS: Abil[] = [
  {},
  { rew: 1 },
  { rew: 1, dash: 1 },
  { rew: 1, dash: 1, dbl: 1 },
  { rew: 1, dash: 1, wire: 1 },
  { rew: 1, dash: 1, dbl: 1, wire: 1 },
  { rew: 1, dash: 1, pause: 1 },
  { rew: 1, dash: 1, dbl: 1, pause: 1 },
  { rew: 1, dash: 1, wire: 1, pause: 1 },
  { rew: 1, dash: 1, dbl: 1, wire: 1, pause: 1 },
];
const LABEL = [
  '기본',
  '되감기',
  '빨리감기',
  '더블 덱',
  '와이어',
  '더블 덱+와이어',
  '일시정지',
  '더블 덱+일시정지',
  '와이어+일시정지',
  '더블 덱+와이어+일시정지',
];
const within = (a: Abil, has: (k: string) => boolean) => Object.keys(a).every(has);
/** 닿는 데 필요한 능력 단계들. 여럿이면 그중 하나만 있으면 된다 */
type RoomResult = {
  hash: string;
  at: Record<string, string>;
  reach: Record<string, Record<string, number[]>>;
  /** 처음 보는 사람 눈으로 훑은 결과. 능력 단계마다 애매한 턱(near)과 못 나오는 구덩이(trap) */
  look: Record<string, ReturnType<RoomSolver['survey']>>;
};
type Matrix = Record<string, RoomResult>;

const matrix: Matrix = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const W = buildWorld();
/** 닿을 수 있어야 하는 물건 */
const goal = (e: Ent) => thingOf(e.type)?.check === 'goal';
const doorId = (d: Room['doors'][number]) => '>' + d.to;

function nodes(r: Room) {
  const from: Record<string, [number, number]> = {},
    targets: Target[] = [];
  for (const d of r.doors) {
    const [x, y] = d.at;
    from[doorId(d)] = d.side === 'U' ? [x, y - 2.6] : [x, y];
    targets.push({
      id: doorId(d),
      x,
      y,
      test:
        d.side === 'U'
          ? p => Math.abs(p.x - x) < 2.2 && p.y > y - 0.2
          : p => p.ground && Math.abs(p.x - x) < 1.2 && Math.abs(p.y - y) < 0.6,
    });
  }
  for (const e of r.ents) {
    if (e.type === 'start') from.start = [e.x, e.y];
    if (!goal(e)) continue;
    if (e.type === 'ability') from[e.id] = [e.x + 0.5, e.y];
    targets.push({ id: e.id, x: e.x + 0.4, y: e.y, test: p => Math.abs(p.x - e.x - 0.4) < 0.9 && Math.abs(p.y - e.y) < 1.2 });
  }
  return { from, targets };
}
/** 지형의 지문. 문의 열쇠와 물건의 자리는 따로 본다: 물건을 빼거나 열쇠만 바꾸면 다시 풀 필요가 없다 */
const hashOf = (r: Room) => {
  const h = createHash('sha1');
  for (let y = 0; y < r.H; y++) h.update(W.tiles.subarray((r.y + y) * W.W + r.x, (r.y + y) * W.W + r.x + r.W));
  h.update(
    JSON.stringify([
      r.doors.map(d => [d.to, d.side, d.at]),
      r.gravity,
      r.ents.filter(e => !!thingOf(e.type) && !thingOf(e.type)!.check).map(e => ({ ...e, room: 0 })),
    ]),
  );
  return h.digest('hex').slice(0, 12);
};
/** 물건마다의 자리 */
const spots = (r: Room) => Object.fromEntries(r.ents.filter(e => goal(e)).map(e => [e.id, `${e.x - r.x},${e.y - r.y}`]));
const fresh = (r: Room) => {
  const m = matrix[r.id];
  return m?.look && m.hash === hashOf(r) && Object.entries(spots(r)).every(([id, at]) => m.at[id] === at);
};
function solveRoom(r: Room): RoomResult {
  const hash = hashOf(r); // 풀이가 물체를 건드리기 전에 떠 둔다
  const { from, targets } = nodes(r),
    reach: RoomResult['reach'] = {};
  const solver = new RoomSolver(W, r, targets, LEVELS);
  const gated = r.ents.some(e => e.type === 'switch'),
    hooked = r.ents.some(e => e.type === 'hook'),
    voiced = r.ents.some(e => e.type === 'horn');
  for (const src in from) reach[src] = {};
  // 능력 단계마다 모든 자리를 본다. 약한 단계에서 푼 것을 강한 단계가 이어받는다
  LEVELS.forEach((abil, lv) => {
    if ((lv === 0 && !gated) || (abil.wire && !hooked) || (abil.pause && !voiced)) return;
    for (const [src, at] of Object.entries(from)) {
      const got = reach[src],
        known = (id: string) => (got[id] ?? []).some(q => within(LEVELS[q], k => k in abil)),
        want = new Set(targets.filter(t => t.id !== src && !known(t.id)).map(t => t.id));
      if (!want.size) continue;
      for (const id of solver.reach(lv, at, want)) if (want.has(id)) (got[id] ??= []).push(gated || lv !== 1 ? lv : 0);
    }
  });
  // 한 번 뛰면 3.58칸. 그보다 두 칸쯤 더 높아야 안 된다는 것이 보인다. 약한 중력과 회색 방은 아직 보지 않는다
  const look: RoomResult['look'] = {};
  if (!r.gray && r.gravity === 1)
    for (const lv of [1, 2]) {
      const open = r.doors.filter(d => !d.need || d.need.startsWith('power') || d.need in LEVELS[lv]).map(doorId),
        starts = Object.entries(from).filter(([k]) => k === 'start' || open.includes(k));
      look[lv] = solver.survey(
        lv,
        starts.map(([, at]) => at),
        [3.58, 6],
      );
    }
  solver.save();
  process.stderr.write(`  ${r.id}: 발판 ${solver.fresh}곳을 풀고 ${solver.reused}곳은 지난번 것을 썼다\n`);
  return { hash, at: spots(r), reach, look };
}

if (process.argv[2] === '--worker') {
  for (const id of process.argv.slice(3)) console.log(JSON.stringify([id, solveRoom(W.rooms[id])]));
  process.exit(0);
}

// ---------------------------------------------------------------- 1) 방
const everything = process.argv.includes('--all'), // 물리를 바꿨을 때
  only = process.argv.slice(2).filter(a => !a.startsWith('--'));
const todo = W.list.filter(r => (only.length ? only.includes(r.id) : everything || !fresh(r))).map(r => r.id);
if (todo.length) {
  console.log(`방 ${todo.length}개를 다시 계산한다`);
  const queue = [...todo];
  await Promise.all(
    Array.from({ length: Math.min(availableParallelism(), queue.length) }, async () => {
      for (let id = queue.shift(); id; id = queue.shift())
        await new Promise<void>((ok, no) => {
          const T0 = Date.now(),
            c = spawn(process.execPath, [fileURLToPath(import.meta.url), '--worker', id!], { stdio: ['ignore', 'pipe', 'inherit'] });
          let out = '';
          c.stdout.on('data', d => (out += d));
          c.on('close', code => {
            if (code) return no(new Error(id + ' 계산 실패'));
            const [k, v] = JSON.parse(out);
            matrix[k] = v;
            console.log(`  ${k} ${((Date.now() - T0) / 1000).toFixed(0)}초`);
            writeFileSync(FILE, JSON.stringify(matrix, null, 1));
            ok();
          });
        });
    }),
  );
}
for (const id of only) {
  const { from, targets } = nodes(W.rooms[id]);
  for (const s of Object.keys(from))
    console.log(
      `${id} ${s}:`,
      targets
        .filter(t => t.id !== s)
        .map(t => `${t.id}=${matrix[id].reach[s][t.id]?.map(q => LABEL[q]).join('|') ?? '불가'}`)
        .join('  '),
    );
}
if (only.length) process.exit(0);

// ---------------------------------------------------------------- 2) 진행
let bad = 0;
const check = (name: string, ok: boolean, more = '') => {
  if (!ok) bad++;
  console.log(ok ? 'OK  ' : 'FAIL', name, more);
};
const can = (need: number[], h: Set<string>) => need.some(q => within(LEVELS[q], k => h.has(k)));

/** 문의 열쇠. 전원 격벽은 차단기를 모두 올려야 열린다 */
const opens = (q: string, have: Set<string>) => (q in POWER ? POWER[q as 'power1'].on.every(r => have.has('breaker:' + r)) : have.has(q));
/** 능력을 정해 두고 어디까지 가는지. grab이면 닿는 능력을 주우며 계속 간다. 도중에 주운 능력은 skip에 있으면 무시한다. */
function walk(start: string, have: Set<string>, grab = true, skip: string[] = []) {
  const seen = new Set([start]),
    order: string[] = [];
  for (let grew = true; grew;) {
    grew = false;
    for (const n of [...seen]) {
      const i = n.indexOf('|'),
        room = n.slice(0, i),
        at = n.slice(i + 1);
      const go = (m: string) => {
        if (!seen.has(m)) {
          seen.add(m);
          grew = true;
        }
      };
      for (const [t, need] of Object.entries(matrix[room].reach[at] ?? {})) {
        if (!can(need, have)) continue;
        if (t.startsWith('ability:')) {
          const a = t.slice(8);
          if (skip.includes(a)) continue;
          go(`${room}|${t}`);
          if (grab && !have.has(a)) {
            have.add(a);
            order.push(a);
            grew = true;
          }
        } else {
          go(`${room}|${t}`);
          if (t.startsWith('breaker:') && !have.has(t)) {
            have.add(t);
            grew = true;
          }
        }
      }
      if (at.startsWith('>')) {
        const to = at.slice(1),
          l = LINKS.find(q => (q.a === room && q.b === to) || (q.b === room && q.a === to))!;
        if (l.need.every(q => opens(q, have))) go(`${to}|>${room}`);
      }
    }
  }
  return { seen, order, rooms: new Set([...seen].map(n => n.split('|')[0])) };
}
const START = 'dock|start';
const all = walk(START, new Set<string>());
check('모든 능력을 얻을 수 있다', all.order.length === 6, all.order.join(' → '));
check('보스 방까지 갈 수 있다', all.rooms.has('boss'));
const end = walk(START, new Set(['null']));
check(
  `방 ${W.list.length}개에 모두 들어갈 수 있다`,
  end.rooms.size === W.list.length,
  W.list
    .filter(r => !end.rooms.has(r.id))
    .map(r => r.id)
    .join(' '),
);
const items = W.list.flatMap(r => r.ents.filter(e => goal(e)).map(e => `${r.id}|${e.id}`));
check(
  `물건 ${items.length}개를 모두 얻을 수 있다`,
  items.every(i => end.seen.has(i)),
  items.filter(i => !end.seen.has(i)).join(' '),
);

const mid = ['wire', 'pause', 'dbl'] as AbilityId[];
for (const a of mid) {
  const w = walk(
    START,
    new Set<string>(),
    true,
    mid.filter(q => q !== a),
  );
  check(`${a}은 다른 둘 없이도 얻는다`, w.order.includes(a));
}
const early = walk(START, new Set<string>(), true, ['wire', 'pause', 'dbl']);
check('세 능력 없이는 메탈 코어에 못 들어간다', !early.rooms.has('deck3'));
const none = walk(START, new Set<string>(), true, ['dash']);
check('빨리감기 전에는 바깥 구역에 못 나간다', !['wetlock', 'quiet', 'winder'].some(r => none.rooms.has(r)), [...none.rooms].join(' '));

// 애매한 턱과 못 나오는 구덩이
{
  const near: string[] = [],
    trap: string[] = [],
    dbl = walk(START, new Set<string>(), true, ['wire', 'pause', 'dbl']);
  for (const r of W.list) {
    for (const [lv, rooms] of [
      [1, none.rooms],
      [2, dbl.rooms],
    ] as const) {
      if (!rooms.has(r.id)) continue;
      const q = matrix[r.id].look[lv];
      if (!q) continue;
      near.push(...q.near.map(n => `${r.id} ${n}(${LABEL[lv]})`));
      // 능력을 얻는 방은 그 능력으로만 나간다
      if (!r.ents.some(e => e.type === 'ability')) trap.push(...q.trap.map(n => `${r.id} ${n}(${LABEL[lv]})`));
    }
  }
  check('못 가는 발판은 한눈에 못 가 보인다', !near.length, near.join('  '));
  check('내려서면 못 나오는 자리가 없다', !trap.length, trap.join('  '));
}

// 능력 사이의 거리: 한 능력에서 다음 능력까지 방을 몇 번이나 옮겨 다니는가 (가장 짧은 길로)
function trip(from: string, to: string, have: Set<string>): [number, string] {
  const at = new Map([[from, 0]]),
    q = [from];
  for (const n of q) {
    const [room, spot] = n.split('|'),
      d = at.get(n)!;
    if (n === to) return [d, n];
    const add = (m: string, c: number) => {
      if (at.has(m)) return;
      at.set(m, d + c);
      q.push(m);
    };
    for (const [t, need] of Object.entries(matrix[room].reach[spot] ?? {})) if (can(need, have)) add(`${room}|${t}`, 0);
    if (spot.startsWith('>')) {
      const l = LINKS.find(k => (k.a === room && k.b === spot.slice(1)) || (k.b === room && k.a === spot.slice(1)))!;
      if (l.need.every(k => opens(k, have))) add(`${spot.slice(1)}|>${room}`, 1);
    }
  }
  return [Infinity, from];
}
/** 차단기에 닿은 뒤에는 그 방의 아무 문으로나 나갈 수 있다고 본다 */
const legs = (name: string, stops: [string, string][], from: string, have: string[], least: number) => {
  const h = new Set(have);
  let at = from,
    n = 0;
  for (const [room, what] of stops) {
    n += trip(at, `${room}|${what}`, h)[0];
    h.add(what.replace('ability:', ''));
    const exits = Object.keys(matrix[room].reach).filter(k => k.startsWith('>'));
    // 다음 목적지에 가장 가까운 문
    const next = stops[stops.findIndex(s => s[1] === what) + 1];
    at = next
      ? exits.map(k => `${room}|${k}`).sort((a, b) => trip(a, `${next[0]}|${next[1]}`, h)[0] - trip(b, `${next[0]}|${next[1]}`, h)[0])[0]
      : at;
  }
  check(`${name}까지 방을 ${least}번 넘게 옮긴다`, n > least && n < 99, `${n}번`);
};
legs(
  '되감기',
  [
    ['manifest', 'breaker:manifest'],
    ['archive', 'ability:rew'],
  ],
  START,
  [],
  6,
);
legs(
  '빨리감기',
  [
    ['tunnel', 'breaker:tunnel'],
    ['coolant', 'breaker:coolant'],
    ['arena', 'ability:dash'],
  ],
  'archive|ability:rew',
  ['rew', 'breaker:manifest'],
  7,
);
legs(
  '더블 덱',
  [['twin', 'ability:dbl']],
  'arena|ability:dash',
  ['rew', 'dash', 'breaker:manifest', 'breaker:tunnel', 'breaker:coolant'],
  7,
);
legs(
  '와이어',
  [['tangle', 'ability:wire']],
  'arena|ability:dash',
  ['rew', 'dash', 'breaker:manifest', 'breaker:tunnel', 'breaker:coolant'],
  7,
);

// 갇힘: 열쇠(능력과 차단기)를 어떤 순서로 얻든, 그때 갈 수 있는 모든 자리에서 다음 열쇠로 갈 수 있어야 한다.
// 녹음한 덱에서 되살아나므로 막다른 곳에 들어가면 새 게임 말고는 길이 없다
{
  const KEYS = [...items.filter(i => i.includes('|ability:') || i.includes('|breaker:'))],
    keyOf = (n: string) => n.split('|')[1].replace('ability:', ''),
    nodes = W.list.flatMap(r => Object.keys(matrix[r.id].reach).map(s => `${r.id}|${s}`)),
    flood = (from: string[], next: Map<string, string[]>) => {
      const seen = new Set(from);
      for (const n of seen) for (const m of next.get(n) ?? []) seen.add(m);
      return seen;
    },
    tried = new Set<string>(),
    trapped = new Map<string, string>();
  const visit = (have: Set<string>) => {
    const id = [...have].sort().join(' ');
    if (tried.has(id)) return;
    tried.add(id);
    const to = new Map<string, string[]>(),
      back = new Map<string, string[]>(),
      link = (a: string, b: string) => {
        to.set(a, [...(to.get(a) ?? []), b]);
        back.set(b, [...(back.get(b) ?? []), a]);
      };
    for (const n of nodes) {
      const [room, at] = n.split('|');
      for (const [t, need] of Object.entries(matrix[room].reach[at])) if (can(need, have)) link(n, `${room}|${t}`);
      if (!at.startsWith('>')) continue;
      const l = LINKS.find(q => (q.a === room && q.b === at.slice(1)) || (q.b === room && q.a === at.slice(1)))!;
      if (l.need.every(q => opens(q, have))) link(n, `${at.slice(1)}|>${room}`);
    }
    const seen = flood([START], to),
      goals = KEYS.filter(k => seen.has(k) && !have.has(keyOf(k))),
      safe = flood(goals.length ? goals : nodes.filter(n => n.startsWith('shaft|') && seen.has(n)), back);
    // 차단기 자리에서 나가는 길은 따로 재지 않는다. 문에서 문까지만 본다
    for (const n of seen) if (n.includes('|>') && !safe.has(n) && !trapped.has(n)) trapped.set(n, id || '처음');
    for (const k of goals) visit(new Set([...have, keyOf(k)]));
  };
  visit(new Set());
  check(`갇히는 곳 없음 (얻는 순서 ${tried.size}가지)`, !trapped.size, [...trapped].map(([n, h]) => `${n} [${h}]`).join(', '));
}
// 능력마다 이미 지나온 구역의 길이 몇 군데 열리는지 (직선화 방지)
let base = new Set<string>(['rew']);
let before = walk(START, new Set(base), false);
for (const a of ['dash', ...mid, 'mag']) {
  const have = new Set([...base, a]),
    now = walk(START, have, false);
  // 새로 닿는 자리와, 이미 가 본 방에서 새로 열리는 문을 함께 센다
  const opened = new Set(
    [...now.seen]
      .map(n => n.split('|')[0])
      .filter(
        (r, i, l) => before.rooms.has(r) && l.indexOf(r) === i && [...now.seen].some(n => n.startsWith(r + '|') && !before.seen.has(n)),
      ),
  );
  for (const l of LINKS)
    if (l.need.includes(a as AbilityId) && l.need.every(q => opens(q, have)))
      for (const r of [l.a, l.b]) if (before.rooms.has(r)) opened.add(r);
  const zones = new Set([...opened].map(r => W.rooms[r].zone));
  check(`${a}: 지나온 방 ${opened.size}곳에서 새 길`, zones.size >= 2, [...zones].join(' '));
  base = have;
  before = now;
}
console.log(bad ? `실패 ${bad}건` : '모두 통과');
process.exitCode = bad ? 1 : 0;
