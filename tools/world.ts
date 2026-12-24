/**
 * 세계 검사: npm run world [방 이름...]
 * 1) 방마다 문과 물건 사이를 실제로 움직여 본다. 바뀐 방만 다시 계산하고 결과를 world-matrix.json에 남긴다.
 * 2) 그 결과로 처음부터 끝까지 진행되는지, 세 구역을 어느 순서로든 갈 수 있는지, 갇히는 곳이 없는지 본다.
 */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import type { AbilityId, Room } from '../src/engine/types.ts';
import { buildWorld } from '../src/world/build.ts';
import { LINKS } from '../src/world/map.ts';
import { type Abil, explore, type Memo, type Target } from './solve.ts';

const FILE = fileURLToPath(new URL('./world-matrix.json', import.meta.url));
/** 능력이 늘어나는 단계. 이동에 영향을 주는 것만 */
const LEVELS: Abil[] = [
  {},
  { rew: 1 },
  { rew: 1, dash: 1 },
  { rew: 1, dash: 1, dbl: 1 },
  { rew: 1, dash: 1, wire: 1 },
  { rew: 1, dash: 1, dbl: 1, wire: 1 },
];
const LABEL = ['기본', '되감기', '빨리감기', '더블 덱', '와이어', '더블 덱+와이어'];
const within = (a: Abil, has: (k: string) => boolean) => Object.keys(a).every(has);
/** 닿는 데 필요한 능력 단계들. 여럿이면 그중 하나만 있으면 된다 */
type RoomResult = { hash: string; reach: Record<string, Record<string, number[]>> };
type Matrix = Record<string, RoomResult>;

const W = buildWorld();
const KEYS = new Set(['ability', 'log', 'cell', 'track', 'mod', 'spool', 'scarf', 'deck', 'parcel']);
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
    if (!KEYS.has(e.type)) continue;
    if (e.type === 'ability') from[e.id] = [e.x + 0.5, e.y];
    targets.push({ id: e.id, x: e.x + 0.4, y: e.y, test: p => Math.abs(p.x - e.x - 0.4) < 0.9 && Math.abs(p.y - e.y) < 1.2 });
  }
  return { from, targets };
}
const hashOf = (r: Room) => {
  const h = createHash('sha1');
  for (let y = 0; y < r.H; y++) h.update(W.tiles.subarray((r.y + y) * W.W + r.x, (r.y + y) * W.W + r.x + r.W));
  h.update(
    JSON.stringify([
      r.doors,
      r.gravity,
      r.ents.filter(e => !['crate', 'tnt', 'walker', 'gate', 'mini', 'rubble'].includes(e.type)).map(e => ({ ...e, room: 0 })),
    ]),
  );
  return h.digest('hex').slice(0, 12);
};
function solveRoom(r: Room): RoomResult {
  const hash = hashOf(r); // 풀이가 물체를 건드리기 전에 떠 둔다
  const { from, targets } = nodes(r),
    reach: RoomResult['reach'] = {};
  const memos: Memo[] = LEVELS.map(() => new Map());
  const gated = r.ents.some(e => e.type === 'switch'),
    hooked = r.ents.some(e => e.type === 'hook');
  for (const [src, at] of Object.entries(from)) {
    const got: Record<string, number[]> = (reach[src] = {});
    LEVELS.forEach((abil, lv) => {
      if ((lv === 0 && !gated) || (abil.wire && !hooked)) return;
      const known = (id: string) => (got[id] ?? []).some(q => within(LEVELS[q], k => k in abil)),
        want = targets.filter(t => t.id !== src && !known(t.id));
      if (!want.length) return;
      const res = explore(W, r, at, targets, abil, memos[lv]);
      for (const id of res.hit.keys()) if (id !== src && !known(id)) (got[id] ??= []).push(gated || lv !== 1 ? lv : 0);
    });
  }
  return { hash, reach };
}

if (process.argv[2] === '--worker') {
  for (const id of process.argv.slice(3)) console.log(JSON.stringify([id, solveRoom(W.rooms[id])]));
  process.exit(0);
}

// ---------------------------------------------------------------- 1) 방
const matrix: Matrix = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const only = process.argv.slice(2);
const todo = W.list.filter(r => (only.length ? only.includes(r.id) : matrix[r.id]?.hash !== hashOf(r))).map(r => r.id);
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
        } else go(`${room}|${t}`);
      }
      if (at.startsWith('>')) {
        const to = at.slice(1),
          l = LINKS.find(q => (q.a === room && q.b === to) || (q.b === room && q.a === to))!;
        if (l.need.every(q => have.has(q))) go(`${to}|>${room}`);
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
const items = W.list.flatMap(r => r.ents.filter(e => KEYS.has(e.type)).map(e => `${r.id}|${e.id}`));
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

// 갇힘: 어떤 시점에 어디에 있든 가운데 통로로 돌아올 수 있어야 한다
const stages: [string, string[]][] = [
  ['빨리감기 뒤', mid],
  ...mid.map(a => [a + '만 얻고', mid.filter(q => q !== a)] as [string, string[]]),
  ['끝까지', []],
];
for (const [name, skip] of stages) {
  const have = new Set<string>(),
    w = walk(START, have, true, skip);
  const stuck = [...w.seen].filter(n => /\|(>|ability)/.test(n) && ![...walk(n, new Set(have), true, skip).rooms].includes('shaft'));
  check(`갇히는 곳 없음 (${name})`, !stuck.length, stuck.join(' '));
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
    if (l.need.includes(a as AbilityId) && l.need.every(q => have.has(q)))
      for (const r of [l.a, l.b]) if (before.rooms.has(r)) opened.add(r);
  const zones = new Set([...opened].map(r => W.rooms[r].zone));
  check(`${a}: 지나온 방 ${opened.size}곳에서 새 길`, zones.size >= 2, [...zones].join(' '));
  base = have;
  before = now;
}
console.log(bad ? `실패 ${bad}건` : '모두 통과');
process.exitCode = bad ? 1 : 0;
