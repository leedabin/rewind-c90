/** 규칙 검사: npm test. 몇 초 안에 끝난다. 지형이 통과 가능한지는 npm run world가 본다. */
import { readdirSync, readFileSync } from 'node:fs';
import { DOOR_CLEAR, K } from '../src/engine/constants.ts';
import { hitMini, startMini } from '../src/zones/minis/rules.ts';
import { SAVE_VERSION, migrate } from '../src/game/save.ts';
import { Sim } from '../src/game/sim.ts';
import { readMel } from '../src/engine/score.ts';
import type { AbilityId, Ent, Input, SongId } from '../src/engine/types.ts';
import { HEART, heartOpen } from '../src/story/heart.ts';
import { PARCELS } from '../src/story/parcels.ts';
import { STORY_SONGS } from '../src/story/songs.ts';
import { ENEMIES, ZONES } from '../src/zones/index.ts';
import { horn, laneOf } from '../src/things/horn.ts';
import { breakCrate } from '../src/things/crate.ts';
import { all, one } from '../src/engine/find.ts';
import { MINIS, type MiniName } from '../src/zones/minis/index.ts';
import { report } from './deps.ts';
import { quickest } from '../tools/solve.ts';

let bad = 0;
const ok = (name: string, v: unknown, more = '') => {
  if (!v) bad++;
  console.log(v ? 'OK  ' : 'FAIL', name, more);
};
type Log = Record<string, number>;
function game(abil: AbilityId[] = [], songs: SongId[] = []) {
  const sim = new Sim(),
    log: Log = {};
  for (const a of abil) sim.save.abil[a] = 1;
  if (songs.length) {
    sim.save.mods.mixer = 1;
    sim.save.mix = { own: {}, order: songs, cap: 90 };
  }
  const run = (inp: Input | ((i: number) => Input) = {}, n = 1) => {
    for (let i = 0; i < n; i++) {
      const q = typeof inp === 'function' ? inp(i) : inp;
      sim.jumpHeld = q.jump;
      sim.step(q);
      for (const e of sim.events) log[e.type] = (log[e.type] ?? 0) + 1;
    }
  };
  const go = (room: string, x: number, y: number) => {
    const r = sim.W.rooms[room];
    Object.assign(sim.p, { x: r.x + x, y: r.y + y, vx: 0, vy: 0, safe: [r.x + x, r.y + y], state: 'play', hp: sim.maxHp });
    sim.hist = [];
    run();
    return r;
  };
  const foe = (t: string) => sim.room.ents.find(e => e.type === t && !e.dead)!;
  return { sim, log, run, go, foe };
}

// ---------------------------------------------------------------- 구조
for (const [name, pass, why] of report) ok(name, pass, why);
// ---------------------------------------------------------------- 움직임과 상자
{
  const { sim, log, run, go, foe } = game();
  run({}, 30);
  ok('바닥에 선다', sim.p.ground && sim.p.y === 3);
  const d = go('dock', 17.4, 3);
  for (let i = 0; i < 6; i++) {
    run({ spinP: 1 });
    run({ r: 1 }, 30);
  }
  ok('상자 벽은 스핀으로 뚫린다', sim.p.x > d.x + 20, `상자 ${log.crate}`);
  go('dock', 28, 3);
  const w = foe('walker');
  sim.p.x = w.x + 0.5;
  sim.p.y = w.y + 2.5;
  run({}, 40);
  ok('밟아서 처치', w.dead && log.stomp >= 1);
  go('dock', 47, 3);
  const c = foe('tnt');
  sim.p.x = c.x + 0.5;
  sim.p.y = c.y + 3;
  run({}, 60);
  sim.p.x -= 6;
  run({}, 200);
  ok('배터리 폭발', c.dead && log.boom === 1);
  go('dock', 24, 4);
  run({}, 110);
  ok('가시 피해 뒤 복귀', log.safe >= 1);
  go('dock', 24, 4);
  sim.p.hp = 1;
  run({}, 260);
  ok('쓰러지면 부활', sim.save.deaths === 1 && sim.p.hp === 4);
  go('deck1', 21, 3);
  run({ useP: 1 });
  ok('덱에서는 먼저 물어본다', log.deckMenu === 1 && !sim.save.deck);
  sim.record();
  run({}, 70);
  ok('재생 덱 저장', sim.save.deck === 'deck1');
  sim.respawn();
  ok('저장한 덱에서 부활', sim.room.id === 'deck1' && Math.abs(sim.p.x - sim.room.x - 21) < 0.1);
}
// ---------------------------------------------------------------- 되감기 퍼즐
{
  const { sim, run, go } = game();
  const r = go('archive', 28.4, 3);
  run({}, 40);
  ok('되감기 획득', sim.abil.rew);
  const door = one(r, 'door')!,
    sw = one(r, 'switch')!;
  // 되감지 않는 가장 빠른 길. 그냥 달릴 때와, 업템포를 끼우고 터뜨린 채 달릴 때
  const inDoor = (p: { x: number; y: number }) => p.y > r.y + 11.9 && p.x > r.x + 37.6;
  const time = (runBy: number) => quickest(sim.W, r, [sw.x + 0.5, 3], inDoor, 6, runBy);
  const plain = time(1),
    blazing = time(1.12 * 1.45);
  ok(
    '되감지 않으면 어떻게 달려도 문이 먼저 닫힌다',
    plain! > sw.time + 1 && blazing! > sw.time + 0.4,
    `문 ${sw.time}초, 달리기 ${plain?.toFixed(2)}초, 배속 질주 ${blazing?.toFixed(2)}초`,
  );
  // 스위치부터 치고 달려가는 첫 시도는 실패한다
  go('archive', 33.4, 3);
  run({ spinP: 1 });
  run({}, 3);
  ok('스위치로 문이 열린다', !door.closed);
  run({}, 120);
  ok('시간이 지나면 닫힌다', door.closed);
  // 문 앞에서 뛰어내려 치고 되감는다. 조금 머뭇거려도 된다
  for (const wait of [0, 45]) {
    go('archive', 36.5, 12);
    run({}, 30);
    for (let i = 0; i < 60 && sim.p.ground; i++) run({ l: 1 });
    for (let i = 0; i < 120 && !sim.p.ground; i++) run();
    run({}, 8 + wait);
    run({ spinP: 1 });
    run({}, 6);
    run({ rew: 1 });
    for (let n = 0; sim.p.state === 'rew' && sim.p.x < r.x + 36.3 && n < 400; n++) run({ rew: 1 });
    run({ r: 1 }, 40);
    ok(`뛰어내려 치고 되감으면 지난다${wait ? ' (머뭇거려도)' : ''}`, sim.p.x > r.x + 40, `x ${(sim.p.x - r.x).toFixed(1)}`);
  }
  go('archive', 42.9, 12);
  run({ spinP: 1 });
  run({ l: 1 }, 40);
  ok('반대쪽에서는 스위치만으로 돌아온다', sim.p.x < r.x + 38);
  sim.p.tape = 100;
  run({}, 60);
  sim.flow = 80;
  run({}, 2);
  sim.p.inv = 0;
  sim.hurt(sim.p.x + 1);
  run({}, 5);
  const low = sim.flow;
  run({ rew: 1 }, 12);
  run({}, 3);
  ok('되감으면 체력과 녹음 레벨이 돌아온다', sim.p.hp === 4 && low === 40 && sim.flow === 80);
}
// ---------------------------------------------------------------- 전투방과 능력
{
  const { sim, run, go } = game();
  go('arena', 50, 3);
  run({}, 10);
  for (let t = 0; !sim.got('arena:ff') && t < 4000; t++) {
    sim.p.hp = 4;
    const m = sim.live.find(e => !e.dead);
    if (t % 30 === 0 && m) sim.kill(m);
    // 마지막에 더빙 데크가 나온다. 열릴 때마다 친다
    if (t % 20 === 0 && sim.mini) hitMini(sim, sim.mini, 2);
    run();
  }
  ok('전투방 클리어', sim.got('arena:ff') && sim.got('mini:dub'));
  run({}, 30);
  const r = go('arena', 36, 3);
  run({}, 40);
  ok('빨리감기 획득', sim.abil.dash);
  go('arena', 17.5, 3);
  run({ l: 1, dashP: 1 });
  run({ l: 1 }, 25);
  ok('돌진은 노이즈를 지난다', sim.p.x < r.x + 14);
}
// ---------------------------------------------------------------- 목도리 와이어와 테이프 다리
{
  const leap = (abil: AbilityId[], wet = 0) => {
    const g = game(abil),
      r = g.go('tangle', 12.5, 3);
    g.run({}, 5);
    g.sim.p.inv = 99;
    g.sim.p.wet = wet;
    g.run({ r: 1, jump: 1, jumpP: 1 });
    g.run({ r: 1, jump: 1 }, 10);
    g.run({ r: 1, spinP: 1 });
    g.run({ r: 1 }, 3);
    return { ...g, r };
  };
  const before = leap(['rew', 'dash']);
  ok('와이어가 없으면 캡스턴에서 미끄러진다', !before.sim.p.hook && before.log.slip === 1);
  const g = leap(['rew', 'dash', 'wire']);
  ok('공중에서 휘두르면 감긴다', !!g.sim.p.hook && g.log.hook === 1);
  let top = 0;
  g.run(() => ({ r: g.sim.p.vx >= 0, l: g.sim.p.vx < 0 }), 90);
  g.run(() => ({ r: 1 }), 1);
  for (let i = 0; i < 200 && !(g.sim.p.vx > 9 && g.sim.p.vy > 3); i++) g.run({ r: g.sim.p.vx >= 0, l: g.sim.p.vx < 0 });
  g.run({ r: 1, jump: 1, jumpP: 1 });
  const x0 = g.sim.p.x;
  for (let i = 0; i < 90 && !g.sim.p.ground; i++) {
    g.run({ r: 1, jump: 1 });
    top = Math.max(top, g.sim.p.y - g.r.y);
  }
  ok(
    '흔들리다 놓으면 그 속도로 날아간다',
    !g.sim.p.hook && g.sim.p.x - x0 > 7 && top > 9,
    `가로 ${(g.sim.p.x - x0).toFixed(1)}칸, 높이 ${top.toFixed(1)}`,
  );
  const w = leap(['rew', 'dash', 'wire'], 2.6);
  ok('젖은 목도리는 미끄러진다', !w.sim.p.hook && w.log.slip === 1 && w.log.shake === 1);

  const d = game(['rew', 'dash', 'wire']);
  d.go('dehum', 13, 6);
  d.sim.p.ground = false;
  d.run({ spinP: 1 });
  const hung = !!d.sim.p.hook,
    drip = one(d.sim.room, 'drip')!;
  Object.assign(drip, { x: d.sim.p.x - 0.5, on: 0 });
  d.run({}, 2);
  ok('물줄기에 맞으면 풀린다. 다치지는 않는다', hung && !d.sim.p.hook && d.sim.p.wet > 0 && d.sim.p.hp === 4);

  const f = game(['rew', 'dash']);
  const fr = f.go('flooded', 23.4, 3),
    strap = one(fr, 'strap')!,
    cross = () => {
      for (let i = 0; i < 240 && f.sim.p.state === 'play' && f.sim.p.x < fr.x + 40; i++) f.run({ r: 1 });
      return f.sim.p.x > fr.x + 39.9 && f.sim.p.state === 'play';
    };
  f.sim.p.inv = 99;
  ok('늘어진 테이프 다리로는 못 건넌다', !cross());
  f.go('flooded', 23, 3);
  f.run({}, 5);
  for (let i = 0; i < 3; i++) {
    f.run({ spinP: 1 });
    f.run({}, 35);
  }
  ok('연필을 세 번 돌리면 팽팽해진다', strap.k >= 1 && f.log.crank === 3);
  ok('팽팽한 다리는 걸어서 건넌다', cross());
  f.run({}, 60 * 15);
  ok('시간이 지나면 다시 늘어진다', strap.k === 0);

  const s = game(['rew', 'dash']);
  const at = () => {
    s.go('wetlock', 56, 3);
    s.run({}, 3);
    s.run({ spinP: 1 });
    s.run({}, 30);
    return one(s.sim.room, 'gate', e => e.need === 'wire')!;
  };
  ok('셔터는 와이어가 없으면 꿈쩍하지 않는다', !s.sim.gateOpen(at()));
  s.sim.save.abil.wire = 1;
  const gate = at(),
    other = one(s.sim.W.rooms.dehum, 'gate', e => e.pair === gate.pair)!;
  ok('손잡이에 걸면 양쪽이 함께 열린다', s.sim.gateOpen(gate) && s.sim.gateOpen(other) && s.log.winch === 1);
}
// ---------------------------------------------------------------- 믹스테이프
{
  const speed = (songs: SongId[], drop = false) => {
    const g = game([], songs);
    g.go('deck1', 6, 3);
    if (drop) {
      g.sim.flow = 100;
      g.run({ dropP: 1 });
    }
    g.run({ r: 1 }, 20);
    return g.sim.p.vx;
  };
  const v = [speed([]), speed(['up']), speed(['up'], true)];
  ok('업템포: 항상 빠르고, 터뜨리면 더 빠르다', v[0] < v[1] && v[1] < v[2], v.map(q => q.toFixed(1)).join(' < '));

  const g = game([], ['bass', 'up']);
  g.go('dock', 28, 3);
  g.run({ dropP: 1 });
  ok('레벨이 덜 찼으면 터지지 않는다', !g.sim.drop);
  g.sim.flow = 60;
  g.sim.p.inv = 99;
  g.run({}, 600);
  ok('레벨은 시간이 지나도 줄지 않는다', g.sim.flow === 60);
  g.sim.flow = 100;
  g.run({ dropP: 1 });
  ok('버튼을 눌러야 타이틀곡이 터진다', g.sim.drop?.k === 'bass' && g.sim.flow === 0);
  g.run({}, 70);
  ok('저음 폭발이 주변 적을 부순다', g.log.wave === 3 && !g.sim.foes().some(e => Math.abs(e.x - g.sim.p.x) < 6));
  g.sim.mixTitle('up');
  ok('타이틀곡 바꾸기', g.sim.title === 'up');

  const e = game(['rew'], ['echo']);
  e.go('dock', 28, 3);
  e.run({ r: 1 }, 50);
  e.sim.p.inv = 99;
  e.run({}, 5);
  const w = e.foe('walker');
  w.x = e.sim.p.x - 4;
  w.still = 1;
  e.sim.p.x += 3;
  e.sim.flow = 100;
  e.run({ dropP: 1 });
  e.run({}, 140);
  ok('재연: 지난 길의 적을 친다', w.dead);
  e.sim.flow = 100;
  e.run({}, 3);
  e.run({ dropP: 1 });
  e.run({ rew: 1 }, 20);
  e.run({}, 5);
  ok('되감아도 쓴 드롭은 다시 차지 않는다', e.sim.flow < 50, String(e.sim.flow));

  const c = game([], ['cancel']);
  c.go('deck1', 6, 3);
  c.run({}, 60 * 14);
  c.sim.p.inv = 0;
  c.sim.hurt(0);
  const h1 = c.sim.p.hp;
  c.sim.p.inv = 0;
  c.sim.hurt(0);
  ok('노이즈 캔슬: 한 번 막고 다음은 맞는다', h1 === 4 && c.sim.p.hp === 3);
  c.sim.p.inv = 0;
  c.sim.flow = 100;
  c.run({ dropP: 1 });
  ok('무음 동안에는 다치지 않는다', !c.sim.hurt(0));
  const m = game([], ['magnet']);
  m.go('dock', 30, 6);
  m.sim.flow = 100;
  m.run({ dropP: 1 });
  m.run({}, 100);
  ok('대흡인: 끌려온 적이 부서진다', m.sim.save.kills >= 1);
  const l = game([], ['lull']);
  l.go('dock', 24.5, 6);
  l.sim.p.inv = 99;
  l.sim.flow = 100;
  l.go('dock', 27, 3);
  l.sim.p.inv = 99;
  l.run({ dropP: 1 });
  const q = l.foe('walker'),
    x0 = q.x;
  l.run({}, 30);
  ok('느린 밤: 세상이 느려진다', Math.abs(q.x - x0) < 0.5);
  const b = game(['rew'], ['blank']);
  b.go('deck1', 6, 3);
  b.sim.p.hp = 2;
  b.sim.p.tape = 10;
  b.sim.flow = 100;
  b.run({ dropP: 1 });
  ok('덮어쓰기: 체력과 테이프가 찬다', b.sim.p.hp === 3 && b.sim.p.tape === 100);
  ok(
    '길이를 넘는 곡은 거절',
    (() => {
      const s = game([], ['up', 'bass', 'cancel']).sim;
      s.save.mix.cap = 30;
      return s.mixToggle('lull') === 'full';
    })(),
  );
}
// ---------------------------------------------------------------- 보스
{
  const { sim, log, run, go } = game(['rew', 'dash', 'dbl']),
    r = go('boss', 26, 3),
    b = sim.boss;
  let f = 0;
  for (; !b.dead && sim.p.state !== 'dead' && f < 60 * 240; f++) {
    const p = sim.p,
      dx = b.x - p.x,
      o: Input = {},
      stuck = b.mode === 'slam' && b.k;
    if (!b.on || b.mode === 'intro') o.r = p.x < r.x + 45;
    else if (stuck) {
      o.r = dx > 1.6;
      o.l = dx < -1.6;
      if (Math.abs(dx) < 2.6 && p.spinCd <= 0) o.spinP = 1;
    } else if (b.mode === 'slam') {
      o.r = dx < 0;
      o.l = dx > 0;
      if (p.x > r.x + 65) {
        o.l = 1;
        o.r = 0;
      }
      if (p.x < r.x + 31) {
        o.r = 1;
        o.l = 0;
      }
    } else if (b.mode === 'beam' && Math.abs(dx) < 3.4 && Math.sign(-dx) === b.dir && p.dashCd <= 0) {
      o.dashP = 1;
      o.r = dx > 0;
      o.l = dx < 0;
    }
    if (sim.shots.some(s => !s.ref && Math.hypot(s.x - p.x, s.y - p.y - 0.6) < 2.1)) o.spinP = 1;
    if (b.bombs.some(c => !c.dead && !c.ref && Math.hypot(c.x - p.x, c.y - p.y) < 2)) o.spinP = 1;
    for (const w of b.waves)
      if (Math.abs(w.x - p.x) < 2 && Math.sign(p.x - w.x) === w.d) {
        o.jump = 1;
        o.jumpP = p.ground;
      }
    if (!p.ground && p.vy > 0) o.jump = 1;
    run(o);
  }
  ok('보스를 이길 수 있다', b.dead, `${(f / 60).toFixed(0)}초, 피격 ${log.hurt ?? 0}`);
  run({}, 300);
  ok('보스 뒤 B면 문이 열린다', sim.save.done && sim.passes('null') && !one(r, 'door', e => e.closed));
}
// ---------------------------------------------------------------- 배치 원칙
{
  const { sim } = game(),
    W = sim.W;
  const everything = W.list.flatMap(r =>
    [...r.ents, ...all(r, 'arena').flatMap(e => e.waves.flat().map(([type, x, y]) => ({ type, x: r.x + x, y: r.y + y })))].map(e => ({
      r,
      e: e as Ent,
    })),
  );
  const wrong = everything.filter(({ r, e }) => ENEMIES[e.type] && ENEMIES[e.type].zone !== r.zone);
  ok('적은 자기 구역에만 산다', !wrong.length, wrong.map(q => q.r.id + ':' + q.e.type).join(' '));
  const close = everything.flatMap(({ r, e }) => {
    const need = ENEMIES[e.type]
      ? (ENEMIES[e.type].clear ?? DOOR_CLEAR.enemy)
      : ['laser', 'press', 'tnt'].includes(e.type)
        ? DOOR_CLEAR.hazard
        : 0;
    return r.doors
      .filter(
        d =>
          Math.hypot(
            e.x - d.at[0],
            (e.type === 'laser' || e.type === 'press' ? Math.max(e.y, Math.min(e.y + e.h, d.at[1])) : e.y) - d.at[1],
          ) < need,
      )
      .map(d => `${r.id}:${e.type}@${e.x - r.x},${e.y - r.y}→${d.to}`);
  });
  ok('출입구 근처에 적과 함정이 없다', !close.length, close.join(' '));
  const g = game();
  let pest = '';
  for (const r of W.list.filter(q => !q.gray && q.ents.some(e => ENEMIES[e.type])))
    for (const d of r.doors) {
      g.sim.save.abil = { rew: 1 };
      const R = g.sim.W.rooms[r.id];
      Object.assign(g.sim.p, { x: d.at[0], y: d.at[1], vx: 0, vy: 0, state: 'play', hp: 4, inv: 0, safe: d.at });
      g.log.hurt = 0;
      for (let i = 0; i < 60 * 12 && g.sim.p.state === 'play'; i++) {
        Object.assign(g.sim.p, { x: d.at[0], y: d.at[1], vy: 0 });
        g.run();
      }
      if (g.log.hurt) pest += `${R.id}→${d.to} `;
    }
  ok('문 앞에 12초 서 있어도 공격받지 않는다', !pest, pest);
  for (const z of ['dock', 'server', 'wet', 'antenna', 'core'] as const)
    ok(`${ZONES[z].name} 전용 적 두 종류 이상`, Object.keys(ZONES[z].enemies).length >= 2);
  const ids = W.list.flatMap(r => r.ents.map(e => e.id));
  ok('이름이 겹치는 물체가 없다', new Set(ids).size === ids.length, ids.filter((q, i) => ids.indexOf(q) !== i).join(' '));
  const small = W.list.filter(r => r.W * r.H < 60 * 17);
  ok('모든 방이 화면 두 개 이상 크기', !small.length, small.map(r => r.id).join(' '));
}
// ---------------------------------------------------------------- 저장: 버전마다의 예시가 지금 버전에서 그대로 이어지는지
{
  const load = (n: number) => JSON.parse(readFileSync(new URL(`./saves/v${n}.json`, import.meta.url), 'utf8')),
    names = readdirSync(new URL('./saves', import.meta.url));
  ok('저장 버전마다 예시가 있다', names.length === SAVE_VERSION, names.join(' '));
  for (let v = 1; v <= SAVE_VERSION; v++) {
    const raw = load(v),
      copy = JSON.stringify(raw),
      s = new Sim(migrate(raw)),
      q = s.save,
      lost = [
        !(q.abil.rew && q.abil.dash) && '능력',
        q.cells !== raw.cells && '체력',
        !(s.got('log:0') && s.got('track:bass') && s.got('arena:ff')) && '물건',
        q.time !== raw.time && '시간',
        q.reels !== raw.reels && '릴',
        !(q.mods.map && q.mods.mixer) && '장치',
        q.mix.cap !== 45 && '테이프 길이',
        q.mix.order.length !== 2 && '끼운 곡',
        s.room.id !== (raw.deck.room ?? raw.deck) && '녹음한 덱',
        !q.mods.travel && '덱 이동',
        JSON.stringify(raw) !== copy && '원본이 바뀜',
      ].filter(Boolean);
    ok(`v${v} 저장이 이어진다`, q.v === SAVE_VERSION && !lost.length, lost.join(', '));
    for (let i = 0; i < 60; i++) s.step({});
    ok(`v${v} 저장으로 움직인다`, Number.isFinite(s.p.x));
    const again = migrate(JSON.parse(JSON.stringify(q)));
    ok(`v${v} 저장 왕복`, JSON.stringify(again.got) === JSON.stringify(q.got));
  }
  const v3 = migrate(load(3));
  ok('정비와 소포도 남는다', v3.up.oil === 1 && v3.spent === 90 && v3.sent[0] === 1 && v3.heard === 2);
  const next = migrate({ ...load(4), v: SAVE_VERSION + 1, 모르는칸: 1 });
  ok('더 새로운 버전의 저장도 진행을 잃지 않는다', !!next.abil.dash && next.cells === 5);
  ok('망가진 저장은 새 게임으로', migrate('??').cells === 4 && migrate(null).cells === 4);
}
// ---------------------------------------------------------------- 녹음하고 갈지, 그냥 갈지
{
  const { sim, log, run, go, foe } = game();
  const w0 = (go('dock', 28, 3), foe('walker'));
  sim.kill(w0);
  go('belt', 5, 3);
  run({}, 5);
  go('dock', 28, 3);
  ok('녹음하지 않으면 처치한 적은 쓰러진 채로 남는다', w0.dead);
  sim.save.visited.deck1 = 1;
  const d = one(sim.W.rooms.deck1, 'deck')!;
  go('deck1', d.x - sim.W.rooms.deck1.x + 1, d.y - sim.W.rooms.deck1.y);
  run({}, 3);
  run({ useP: 1 });
  ok('덱에서는 먼저 물어본다', log.deckMenu === 1 && sim.save.deck !== 'deck1');
  sim.p.hp = 1;
  sim.record();
  ok('녹음하면 체력이 차고 적이 돌아온다', sim.p.hp === sim.maxHp && sim.save.deck === 'deck1' && sim.slain.size === 0);
  go('dock', 28, 3);
  ok('돌아온 적', !w0.dead);
  sim.kill(w0);
  sim.save.visited.deck2 = 1;
  go('deck1', d.x - sim.W.rooms.deck1.x + 1, d.y - sim.W.rooms.deck1.y);
  run({}, 3);
  ok('열차 장치가 없으면 덱 이동이 안 된다', !sim.travel('deck2') && sim.room.id === 'deck1');
  sim.save.mods.travel = 1;
  ok(
    '덱을 옮기면 그 자리에서 녹음하고 적이 돌아온다',
    sim.travel('deck2') && sim.room.id === 'deck2' && sim.save.deck === 'deck2' && sim.slain.size === 0,
  );
}
// ---------------------------------------------------------------- 프레스: 깔릴 때만 다치고, 기둥은 막기만 한다
{
  const { sim, run, go } = game();
  const r = go('belt', 34, 3),
    e = one(r, 'press')!;
  sim.t = e.per * 0.2 - e.ph;
  Object.assign(sim.p, { x: e.x - 0.6, y: r.y + 3, inv: 0 });
  let hurt = false,
    max = 0;
  for (let i = 0; i < 20; i++) {
    run({ r: 1 });
    hurt ||= sim.p.state !== 'play';
    max = Math.max(max, sim.p.x);
  }
  ok('내려온 기둥은 막기만 한다', !hurt && max < e.x + 0.2);
  sim.t = e.per - e.ph - 0.02;
  Object.assign(sim.p, { x: e.x + 0.4, y: r.y + 3, vx: 0, inv: 0, state: 'play' });
  hurt = false;
  for (let i = 0; i < 30; i++) {
    run();
    hurt ||= sim.p.state !== 'play';
  }
  ok('머리에 깔리면 다친다', hurt);
}
// ---------------------------------------------------------------- 상자와 폭발
{
  const { sim, log, run, go } = game();
  const r = go('dock', 28, 3),
    cs = all(r, 'crate'),
    before = sim.save.reels;
  for (const c of cs) breakCrate(sim, c);
  const told = sim.events.some(e => e.type === 'stamp');
  run({}, 2);
  ok('방의 상자를 다 부수면 도장', sim.stamps === 1 && told && sim.save.reels > before, `상자 ${cs.length}, 콤보 ${sim.combo}`);
  sim.save.reels += 500;
  const cap = sim.maxHp;
  ok('도장과 릴로 정비한다', sim.canBuy('oil') === 'ok' && sim.buy('oil') && sim.canBuy('oil') === 'stamps' && sim.maxHp === cap);
  const wall = one(r, 'rubble')!;
  ok('금 간 벽이 있다', !!wall && !sim.got(wall.id));
  const t = one(r, 'tnt')!;
  sim.p.x = r.x + 5;
  Object.assign(t, { x: wall.x - 0.5, y: wall.y, fuse: 0.02, dead: false });
  run({}, 20);
  ok('폭발 상자가 금 간 벽을 무너뜨린다', sim.got(wall.id) && log.rubble === 1);
}
// ---------------------------------------------------------------- 더블 덱
{
  const g = game(['rew', 'dash', 'dbl']);
  g.go('airlock', 24, 3);
  g.run({}, 20);
  const decks = all(g.sim.room, 'duo'),
    on = () => decks.filter(e => e.on).map(e => e.k),
    first = on()[0];
  ok('한쪽 덱의 발판만 서 있다', new Set(on()).size === 1 && on().length < decks.length);
  g.run({ dashP: 1, r: 1 });
  g.run({}, 40);
  ok('달리거나 돌진해서는 바뀌지 않는다', on()[0] === first);
  g.go('airlock', 24, 3);
  g.run({}, 10);
  g.run({ jump: 1, jumpP: 1 });
  g.run({ jump: 1 }, 8);
  ok('한 번 뛰면 다른 덱이 돈다', on()[0] !== first && new Set(on()).size === 1);
  g.run({ jump: 1, jumpP: 1 });
  g.run({ jump: 1 }, 4);
  ok('두 번 뛰면 처음 덱으로 돌아온다', on()[0] === first);

  const d = game(['rew', 'dash', 'dbl']);
  d.go('deck6', 54, 3);
  const door = one(d.sim.room, 'gate', e => e.need === 'dbl')!;
  d.run({}, 20);
  d.run({ jump: 1, jumpP: 1 });
  d.run({ jump: 1 }, 14);
  const shut = !d.sim.gateOpen(door);
  d.run({ jump: 1, jumpP: 1 });
  d.run({}, 2);
  ok('덱이 둘인 문은 앞에서 두 번 뛰어야 열린다', shut && d.sim.gateOpen(door) && d.log.dub === 1);
}
// ---------------------------------------------------------------- 일시정지
{
  const tap = (g: ReturnType<typeof game>, n = 4) => {
    g.run({ rew: 1 }, n);
    g.run();
  };
  const a = game(['rew']);
  a.run({ r: 1 }, 60);
  a.run({ rew: 1 });
  ok('일시정지를 얻기 전에는 누르는 즉시 되감는다', a.sim.p.state === 'rew');
  const g = game(['rew', 'dash', 'pause']);
  g.run({ r: 1 }, 60);
  tap(g);
  ok('짧게 누르면 멈춘다', g.sim.still > 0 && g.log.halt === 1 && !g.log.rewStart);
  tap(g);
  ok('한 번 더 누르면 풀린다', g.sim.still === 0 && g.log.roll === 1);
  g.run({ rew: 1 }, 20);
  ok('길게 누르면 되감는다', g.sim.p.state === 'rew' && g.log.halt === 1);

  const c = game(['rew', 'dash', 'pause']);
  c.go('crane', 10, 3);
  c.run({}, 30);
  const m = one(c.sim.room, 'mover')!,
    w = c.foe('walker');
  tap(c);
  const at = [m.x, w.x];
  c.run({}, 60);
  ok('멈춘 동안 발판도 적도 움직이지 않는다', m.x === at[0] && w.x === at[1]);
  Object.assign(c.sim.p, { x: w.x + 0.5, y: w.y, inv: 0 });
  c.run({}, 5);
  ok('멈춘 적에게는 다치지 않는다', !c.log.hurt);
  c.run({}, 60 * 4);
  ok('시간이 지나면 저절로 풀린다', c.sim.still === 0 && m.x !== at[0]);
  c.sim.p.tape = K.pauseCost - 1;
  tap(c);
  ok('테이프가 모자라면 멈추지 않는다', c.sim.still === 0);
  ok('멈추는 데 드는 테이프는 가만히 있어도 다시 찬다', K.regenTo >= K.pauseCost * 2);

  const d = game(['rew', 'dash', 'pause']);
  d.go('lift', 114, 3);
  const door = one(d.sim.room, 'gate', e => e.need === 'pause')!;
  d.run({}, 30);
  const shut = !d.sim.gateOpen(door);
  tap(d);
  d.run();
  ok('쉬지 않고 도는 문은 곁에서 멈춰야 열리고, 그 뒤로는 열려 있다', shut && d.sim.gateOpen(door) && d.log.jam === 1);

  // 멈춘 소리를 밟고 실제로 시간 안에 건널 수 있는가. 멈추는 순간은 고를 수 있으므로 가장 좋은 때를 찾는다
  const { sim } = game(['rew', 'dash', 'pause']);
  const ways: [room: string, horn: number, from: [number, number], to: [number, number]][] = [
    ['quiet', 0, [44, 18], [46, 32]],
    ['hall', 0, [20, 23], [42, 23]],
    ['mics', 0, [5, 3], [3, 13]],
    ['mics', 0, [3, 13], [10, 23]],
    ['mics', 1, [31, 20], [32, 32]],
    ['still', 0, [23, 3], [5.5, 3]],
    ['still', 1, [38, 3], [43, 10]],
    ['still', 2, [44, 10], [44, 20]],
    ['still', 3, [44, 20], [28, 20]],
    ['console', 0, [53, 3], [51, 19]],
    ['console', 1, [42, 19], [20, 25]],
    ['belt', 0, [60, 20], [80, 22]],
    ['server', 0, [16, 17], [12, 28]],
  ];
  const slow: string[] = [],
    told = new Set<string>();
  for (const [id, n, from, to] of ways) {
    const r = sim.W.rooms[id],
      h = all(r, 'horn')[n],
      { gap, v } = laneOf(h);
    told.add(id + n);
    let best = Infinity;
    for (let k = 0; k < 6; k++) {
      sim.t = (k * gap) / v / 6;
      horn.carry!(sim, h, 0);
      const cr = h.cr.filter(q => !q.dead).map(q => ({ ...q })),
        first = id === 'still' && n === 3 ? cr.sort((p, q) => q.x - p.x)[0] : null,
        s = quickest(
          sim.W,
          r,
          first ? [first.x + 1, first.y + first.h] : [r.x + from[0], r.y + from[1]],
          p =>
            (to[1] === 20 && id === 'still' && n === 2 ? p.y >= r.y + 19 : p.ground && !p.on) &&
            Math.abs(p.x - r.x - to[0]) < 2 &&
            p.y > r.y + to[1] - 0.5,
          K.pause - 0.35,
          1,
          { rew: 1, dash: 1 },
          cr,
          r.y + from[1] - 1,
          2,
        );
      if (s !== null) {
        best = s;
        break;
      }
    }
    if (best > K.pause) slow.push(`${id}#${n}`);
  }
  ok(`멈춘 소리의 길 ${ways.length}곳을 한 번에 건널 수 있다`, !slow.length, slow.join(' '));
  const untold = sim.W.list.flatMap(r => all(r, 'horn').map((_, i) => r.id + i)).filter(k => !told.has(k));
  ok('모든 확성기의 길을 검사한다', !untold.length, untold.join(' '));
}
// ---------------------------------------------------------------- 중간보스
{
  const at: Record<MiniName, [string, number, number]> = {
    grip: ['lift', 50, 3],
    sorter: ['belt', 30, 20],
    fan: ['coolant', 74, 3],
    dub: ['arena', 30, 3],
    shredder: ['tunnel', 55, 3],
    tension: ['winder', 34, 3],
    keeper: ['mold', 26, 3],
    meter: ['hall', 36, 3],
    fader: ['console', 25, 3],
    stereo: ['twin', 20, 3],
    projector: ['dish', 22, 3],
    ladle: ['furnace', 20, 3],
  };
  for (const k of Object.keys(MINIS) as MiniName[]) {
    const { sim, run, go } = game(['rew', 'dash']),
      [room, x, y] = at[k];
    go(room, x, y);
    const e = one(sim.room, 'mini', q => q.k === k)!;
    startMini(sim, e);
    const seen = new Set<string>();
    let open = 0,
      harm = 0;
    for (let i = 0; i < 60 * 40; i++) {
      sim.p.inv = 9;
      run();
      seen.add(e.mode);
      if (e.parts.some((q: { open?: boolean }) => q.open)) open++;
      else harm++;
    }
    ok(
      `${MINIS[k].text.name}: 여러 패턴, 빈틈은 일부 시간만`,
      // 분류기와 국자와 콘솔은 플레이어가 무언가 해야만 열리고, 소음계는 늘 열려 있지만 소리를 내면 닫힌다
      seen.size >= 4 && (k === 'sorter' || k === 'ladle' || k === 'fader' ? open === 0 : k === 'meter' || (open > 60 && harm > open * 0.6)),
      `${[...seen].join(' ')} / 열림 ${Math.round((open / (open + harm)) * 100)}%`,
    );
    for (let i = 0; i < 6000 && !e.dead; i++) {
      sim.p.inv = 9;
      run();
      if (i % 25 === 0) hitMini(sim, e, 2);
    }
    ok(
      `${MINIS[k].text.name}: 쓰러뜨리면 기록되고 문이 열린다`,
      sim.got('mini:' + k) && !sim.fighting && all(sim.room, 'door').every(q => q.key !== k || !!q.closed === !!q.after),
    );
  }
}
// ---------------------------------------------------------------- 소포와 가슴속 목소리
{
  const { sim } = game(),
    nums = sim.W.list.flatMap(r => all(r, 'parcel').map(e => e.n));
  ok('소포는 빠짐없이 하나씩', nums.length === PARCELS.length && new Set(nums).size === PARCELS.length, String(nums.length));
  ok('처음에는 목소리가 조금만 들린다', heartOpen(sim.save) >= 1 && heartOpen(sim.save) < HEART.length);
}
// ---------------------------------------------------------------- 악보: 길이가 맞고, 마디 첫 음이 화음과 부딪히지 않는다
{
  const book = { ...Object.fromEntries(Object.values(ZONES).map(z => [z.id, z.song])), ...STORY_SONGS },
    wrong: string[] = [];
  for (const id in book) {
    const s = book[id],
      st = s.steps ?? 16;
    for (const f of s.form) {
      if (!s.ch[f.c]) wrong.push(`${id}: 화음 ${f.c} 없음`);
      for (const o of f.off ?? []) if (!s.parts[o]) wrong.push(`${id}: 층 ${o} 없음`);
      if (!f.m) continue;
      const m = readMel(s.mel[f.m]);
      if (m.len !== s.ch[f.c].length * st) wrong.push(`${id}.${f.m}: ${m.len}칸, 화음은 ${s.ch[f.c].length * st}칸`);
      for (const n of m.notes) {
        const c = s.ch[f.c][Math.floor(n.at / st)];
        if (n.len >= 6 && c?.some(q => (n.n - q + 120) % 12 === 1))
          wrong.push(`${id}.${f.m} ${Math.floor(n.at / st) + 1}마디: 긴 음 ${n.n}이 화음과 반음으로 부딪힌다`);
      }
    }
    for (const k in s.parts)
      for (const b of s.parts[k].inst === 'morse' ? [] : s.parts[k].p.split('|'))
        if (b !== '-' && b.length !== st) wrong.push(`${id}.${k}: 무늬 ${b.length}칸`);
  }
  ok('악보가 맞아떨어진다', !wrong.length, wrong.join(' / '));
}
console.log(bad ? `실패 ${bad}건` : '모두 통과');
process.exitCode = bad ? 1 : 0;
