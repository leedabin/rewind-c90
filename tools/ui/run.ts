/**
 * 화면 검사: npm run ui [-- 이름] [-- --shots]. 빌드한 게임을 진짜 브라우저에서 열어 사람이 누르듯 눌러 본다.
 * 이름을 주면 그 이름이 든 검사만 돈다. --shots를 주면 고비마다 찍은 화면을 .shots/에 남긴다.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { type Open, type Play, Rig } from './browser.ts';

const args = process.argv.slice(2),
  /** --zones=dock,hub: 그 구역의 방만 그려 본다 */
  zones = (args.find(a => a.startsWith('--zones='))?.slice(8) ?? '').split(',').filter(Boolean),
  want = args.find(a => !a.startsWith('--')) ?? '',
  rig = await Rig.start(args.includes('--shots') ? fileURLToPath(new URL('../../.shots', import.meta.url)) : null),
  save = (n: number, more: object = {}) => ({
    ...JSON.parse(readFileSync(new URL(`../../tests/saves/v${n}.json`, import.meta.url), 'utf8')),
    ...more,
  }),
  list: [string, Open, (t: Play) => Promise<void>][] = [];
const test = (name: string, o: Open, body: (t: Play) => Promise<void>) => void list.push([name, o, body]);
const P1 = 'rewind-c90-p1';

// ---------------------------------------------------------------- 시작과 프로필
test('첫 게임', {}, async t => {
  t.ok('묻지 않고 시작 버튼 하나만 보인다', (await t.buttons()).join() === '시작하기', await t.buttons());
  await t.shot('제목');
  await t.key('Enter');
  t.ok('이야기가 나온다', await t.until(() => document.querySelector('.crt')));
  await t.key('Enter');
  await t.key('Enter');
  t.ok(
    '하역 갑판에서 시작한다',
    await t.until(() => window.game.app.mode === 'play' && !window.game.app.overlay && window.game.sim.room.id === 'dock'),
  );
  t.ok('1번 프로필에 저장된다', await t.see(() => !!localStorage.getItem('rewind-c90-p1')));
  const x = await t.see(() => window.game.sim.p.x);
  await t.page.keyboard.down('ArrowRight');
  t.ok('방향키로 걷는다', await t.until(a => window.game.sim.p.x > a + 1.5, x));
  await t.page.keyboard.up('ArrowRight');
  await t.shot('시작');
});
test('옛 저장', { store: { 'rewind-c90-save': save(1) } }, async t => {
  t.ok(
    '프로필이 생기기 전의 저장이 1번이 된다',
    await t.see(() => !!localStorage.getItem('rewind-c90-p1') && !localStorage.getItem('rewind-c90-save')),
  );
  t.ok('이어서 하기가 보인다', (await t.buttons())[0] === '이어서 하기 (프로필 1)', await t.buttons());
  await t.key('Enter');
  t.ok('녹음한 덱에서 이어진다', await t.until(() => window.game.app.mode === 'play' && window.game.sim.room.id === 'deck1'));
});
test('프로필', { store: { [P1]: save(4) } }, async t => {
  await t.key('ArrowRight');
  await t.key('Enter');
  t.ok('프로필 화면이 열린다', await t.until(() => document.querySelector('.profs')));
  await t.shot('목록');
  const at = () =>
    t.see(() => (document.activeElement as HTMLElement).dataset.pf ?? (document.activeElement as HTMLElement).dataset.del ?? '');
  const seen = [await at()];
  for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft']) {
    await t.key(k);
    seen.push(await at());
  }
  t.ok('좌우로 옮겨 다닌다', seen.join() === '0,1,2,1', seen);
  await t.key('Escape');
  t.ok('닫으면 고르던 버튼으로 돌아온다', (await t.focus()) === '프로필 선택', await t.focus());
  await t.key('Enter');
  await t.click('[data-pf="1"]');
  t.ok('빈 프로필은 새 게임이 된다', await t.until(() => window.game?.app.slot === 1 && document.querySelector('.crt'), undefined, 60000));
  t.ok('1번 프로필은 그대로다', await t.see(() => JSON.parse(localStorage.getItem('rewind-c90-p1')!).cells === 5));
});

// ---------------------------------------------------------------- 메뉴
test('메뉴', { store: { [P1]: save(4, { mods: { map: 1, mixer: 1, scope: 1, manual: 1, slides: 1, diary: 1, travel: 1 } }) } }, async t => {
  await t.key('Enter');
  await t.until(() => window.game.app.mode === 'play' && !window.game.app.overlay);
  await t.key('Escape');
  t.ok('일시정지', await t.until(() => document.querySelector('.pause')));
  await t.shot('일시정지');
  const m = () => t.see(() => (document.activeElement as HTMLElement).dataset.m ?? document.activeElement!.id);
  const seen: string[] = [];
  for (const k of ['ArrowDown', 'ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowUp']) {
    await t.key(k);
    seen.push(await m());
  }
  t.ok('네 방향으로 옮겨 다닌다', seen.join() === 'mixer,scope,scope,diary,slides,mixer,go', seen);
  for (const [k, sel] of [
    ['mixer', '.mix'],
    ['scope', '.arc'],
    ['manual', '.arc'],
    ['slides', '.arc'],
    ['diary', '.arc'],
    ['map', '.map'],
  ]) {
    if (!(await t.see(() => !!document.querySelector('.pause')))) await t.key('Escape');
    await t.click(`[data-m=${k}]`);
    t.ok(`${k} 화면`, await t.until(s => document.querySelector(s), sel));
    await t.shot(k);
    await t.key('Escape');
  }
  await t.key('Escape');
  await t.click('#op');
  await t.click('[data-o=shake]');
  t.ok('옵션이 저장된다', await t.see(() => JSON.parse(localStorage.getItem('rewind-c90-opt')!).shake === false));
  await t.shot('옵션');
  await t.key('Escape');
  await t.click('#ky');
  await t.click('[data-b="keys:jump"]');
  await t.beat();
  await t.key('KeyC');
  t.ok(
    '키를 바꾸면 쓰던 동작에서는 빠진다',
    await t.until(() => {
      const k = window.game.app.opt.keys;
      return k.jump.join() === 'KeyC' && !k.dash.includes('KeyC');
    }),
    await t.see(() => window.game.app.opt.keys),
  );
  await t.shot('조작 설정');
});

// ---------------------------------------------------------------- 재생 덱
test('재생 덱', { store: { [P1]: save(4, { sent: {} }) } }, async t => {
  await t.key('Enter');
  await t.until(() => window.game.app.mode === 'play' && !window.game.app.overlay);
  await t.toDeck();
  await t.key('ArrowUp');
  t.ok('메뉴가 열린다', await t.until(() => document.querySelector('[data-go=rec]')));
  await t.shot('메뉴');
  t.ok('지금 있는 자리를 바로 녹음할 수 있다', (await t.see(() => (document.activeElement as HTMLElement).dataset.go)) === 'rec');
  await t.click('[data-go=mail]');
  await t.click('[data-p="0"]');
  t.ok('소포를 부치면 답장이 온다', (await t.text()).includes('답장') && (await t.see(() => window.game.sim.save.sent[0] === 1)));
  await t.wait(500);
  await t.key('Enter');
  await t.until(() => !window.game.app.overlay);
  await t.key('ArrowUp');
  await t.click('[data-go=go]');
  await t.shot('이동');
  await t.click('[data-r=deck1]');
  t.ok(
    '옮겨 간 덱에 녹음된다',
    await t.until(() => window.game.sim.room.id === 'deck1' && window.game.sim.save.deck === 'deck1' && !window.game.sim.slain.size),
  );
  t.ok('메뉴가 다시 열리지 않는다', !(await t.until(() => window.game.app.overlay, undefined, 1200)));
});
test('정비 안내', { store: { [P1]: save(4, { seen: {}, up: {}, mods: { map: 1 } }) } }, async t => {
  await t.key('Enter');
  await t.until(() => window.game.app.mode === 'play' && !window.game.app.overlay);
  await t.toDeck();
  await t.key('ArrowUp');
  for (let i = 1; i <= 4; i++) {
    t.ok(`안내 ${i}장`, await t.until(n => document.querySelector('.lessonc em')?.textContent === `${n} / 4`, i));
    await t.shot(`안내 ${i}`);
    await t.key('Enter');
  }
  t.ok(
    '선물 둘 가운데 하나를 고른다',
    (await t.see(() => [...document.querySelectorAll('.cost')].filter(e => e.textContent === '선물').length)) === 2,
  );
  await t.shot('선물');
  await t.click('[data-u=oil]');
  t.ok('선물은 릴을 쓰지 않는다', await t.see(() => window.game.sim.save.up.oil === 1 && window.game.sim.save.spent === 0));
  t.ok('선물은 한 번뿐이다', !(await t.text()).includes('선물'));
});

// ---------------------------------------------------------------- 패드
test('패드', { pad: true, store: { [P1]: save(4) } }, async t => {
  await t.frames(3);
  await t.tap(15);
  t.ok('십자키로 고른다', (await t.focus()) === '프로필 선택', await t.focus());
  await t.tap(14);
  await t.tap(0);
  t.ok('A로 시작한다', await t.until(() => window.game.app.mode === 'play' && !window.game.app.overlay));
  await t.see(() => (window.pad.log.length = 0));
  await t.tap(2);
  t.ok('X로 스핀', await t.until(() => window.game.sim.save.used.spin && window.game.sim.p.spinCd !== undefined));
  t.ok('스핀에는 진동이 없다', await t.see(() => window.pad.log.length === 0));
  await t.see(() => {
    const { sim, app } = window.game;
    sim.p.inv = 0;
    sim.hurt(sim.p.x + 1);
    app.after();
  });
  t.ok('맞으면 진동한다', await t.until(() => window.pad.log.length > 0));
  await t.wait(500);
  await t.tap(9);
  t.ok('Menu로 일시정지', await t.until(() => document.querySelector('.pause')));
  await t.click('#ky');
  await t.see(() => document.querySelector<HTMLElement>('[data-b="pads:spin"]')!.focus());
  await t.tap(0);
  await t.beat();
  await t.tap(5);
  t.ok(
    '패드 버튼을 바꾼다',
    await t.until(() => window.game.app.opt.pads.spin.join() === '5'),
    await t.see(() => window.game.app.opt.pads),
  );
  await t.shot('패드 설정');
});

// ---------------------------------------------------------------- 사건이 화면에 닿는지
test('차단기', { q: '?room=manifest&at=9.6,12', play: true }, async t => {
  await t.until(() => window.game.sim.p.ground);
  await t.key('KeyX');
  t.ok('스핀으로 올린다', await t.until(() => Object.keys(window.game.sim.save.got).some(k => k.startsWith('breaker:'))));
  t.ok('몇 개째인지 알려 준다', await t.until(() => /차단기|전원/.test(document.querySelector('#toast')!.textContent!)));
  await t.shot('올린 뒤');
});
test('일시정지', { q: '?room=still&at=34,3&abil=rew,dash', play: true }, async t => {
  await t.page.keyboard.down('ArrowLeft');
  t.ok('집으면 카드가 뜬다', await t.until(() => document.querySelector<HTMLElement>('.card')?.innerText.includes('일시정지')));
  await t.page.keyboard.up('ArrowLeft');
  await t.shot('카드');
  await t.wait(500);
  await t.key('Enter');
  await t.until(() => !window.game.app.overlay && window.game.sim.p.state === 'play');
  t.ok('화면에 버튼이 생긴다', await t.until(() => !!document.querySelector('#ab-pause')));
  t.ok('써 보지 않으면 데키가 버튼을 떠올린다', await t.until(() => window.game.sim.hint === 'tap', undefined, 20000));
  await t.shot('힌트');
  await t.key('KeyV');
  t.ok('짧게 누르면 멈춘다', await t.until(() => window.game.sim.still > 0 && window.game.sim.p.state === 'play'));
  await t.shot('멈춤');
  t.ok('힌트가 사라진다', await t.until(() => window.game.sim.hint !== 'tap'));
  t.ok('저절로 다시 돌아간다', await t.until(() => window.game.sim.still === 0, undefined, 20000));
});
test('중간보스', { q: '?room=lift&at=55,3&abil=rew,dash', play: true }, async t => {
  t.ok('이름과 체력이 뜬다', await t.until(() => !document.querySelector<HTMLElement>('#boss')!.hidden));
  await t.shot('싸움');
  await t.see(() => {
    // 약해진 몸에 튕겨 낸 탄을 맞힌다
    const { sim, tick } = window.game,
      m = sim.mini;
    for (let i = 0; i < 600 && !m.dead; i++) {
      const q = m.parts[0];
      Object.assign(m, { hp: 1, flash: 0 });
      sim.p.inv = 9;
      if (q) sim.shots.push({ x: q.x + q.w / 2, y: q.y + q.h / 2, vx: 0, vy: 0, ox: 0, oy: 0, life: 1, ref: 1 });
      tick();
    }
  });
  t.ok('쓰러지면 막대가 사라진다', await t.until(() => !window.game.sim.mini && document.querySelector<HTMLElement>('#boss')!.hidden));
  t.ok(
    '보상이 나타난다',
    await t.see(() => {
      const { sim } = window.game,
        e = sim.room.ents.find((q: { by?: string }) => q.by);
      return !!e && sim.got('mini:' + e.by);
    }),
  );
  await t.shot('보상');
});
test('물건을 주우면', { q: '?room=dock&at=20,3', play: true }, async t => {
  for (const [ev, what] of [
    [{ type: 'log', n: 0 }, '녹음 1'],
    [{ type: 'ability', a: 'dash' }, '빨리감기'],
    [{ type: 'gotTrack', k: 'bass' }, '새 곡'],
    [{ type: 'mod', k: 'map' }, '지도'],
    [{ type: 'parcel', n: 0 }, '소포'],
  ] as const) {
    await t.see(e => window.game.onEvent({ x: 0, y: 0, ...e }), ev);
    t.ok(`${ev.type} 카드`, await t.until(w => document.querySelector<HTMLElement>('.card')?.innerText.includes(w), what), await t.text());
    await t.wait(500);
    await t.key('Enter');
    await t.until(() => !window.game.app.overlay);
  }
});

// ---------------------------------------------------------------- 도감과 곡: 하나도 빠짐없이
test('도감과 곡', { q: '?room=dock&at=28,3&mods=all', play: true, size: [480, 270] }, async t => {
  const bad = await t.see(() => {
    const { sim, ren, tick } = window.game,
      out: string[] = [];
    window.requestAnimationFrame = () => 0;
    for (const k of window.game.names.foes)
      try {
        if (ren.portrait(k).length < 9000) out.push(`${k}(빈 사진)`);
      } catch (e) {
        out.push(`${k}(${(e as Error).message})`);
      }
    for (const k of window.game.names.songs)
      try {
        Object.assign(sim, { flow: 100, drop: null });
        sim.save.mix.order = [k];
        sim.startDrop();
        for (let i = 0; i < 20; i++) tick();
        ren.frame(1, 0.016, 5, { noAdapt: true });
      } catch (e) {
        out.push(`${k}(${(e as Error).message})`);
      }
    return out;
  });
  t.ok('모든 적의 사진과 모든 곡의 연출이 뜬다', !bad.length, bad.join(' '));
});

// ---------------------------------------------------------------- 방
test('방 전부', { q: '?room=dock&abil=rew,dash,dbl,wire', play: true, size: [480, 270] }, async t => {
  await t.see(() => void (window.requestAnimationFrame = () => 0)); // 스스로 그리는 것을 멈추고 하나씩 그린다
  await t.wait(300);
  const ids = await t.see(
      z =>
        window.game.sim.W.list
          .filter((r: { zone: string }) => !z.length || z.includes(r.zone))
          .map((r: { id: string }) => r.id) as string[],
      zones,
    ),
    dark: string[] = [];
  for (const id of ids) {
    const lit = await t.see(i => {
      const { sim, ren } = window.game,
        r = sim.W.rooms[i],
        [x, y] = r.doors[0].at;
      sim.room = r;
      sim.resetRoom(r);
      Object.assign(sim.p, { x, y, vx: 0, vy: 0, state: 'play', hp: 4, inv: 9, hook: null, on: null });
      for (let k = 0; k < 20; k++) {
        sim.step({});
        for (const e of sim.events.splice(0)) ren.event(e);
      }
      ren.ensure(r);
      Object.assign(ren, { cx: sim.p.x, cy: sim.p.y });
      for (let k = 0; k < 4; k++) ren.frame(1, 0.3, 10 + k, { noAdapt: true });
      const c = document.createElement('canvas'),
        g = c.getContext('2d')!;
      c.width = 48;
      c.height = 27;
      g.drawImage(document.querySelector<HTMLCanvasElement>('#cv')!, 0, 0, 48, 27);
      const d = g.getImageData(0, 0, 48, 27).data,
        v = Array.from({ length: d.length / 4 }, (_, n) => d[n * 4] + d[n * 4 + 1] + d[n * 4 + 2]),
        mid = v.reduce((a, b) => a + b) / v.length;
      return Math.sqrt(v.reduce((a, b) => a + (b - mid) ** 2, 0) / v.length);
    }, id);
    if (!(lit > 12)) dark.push(`${id}(${lit.toFixed(1)})`);
  }
  t.ok(`방 ${ids.length}곳이 그려진다`, ids.length > (zones.length ? 0 : 40) && !dark.length, dark.join(' '));
});

const t0 = performance.now();
for (const [name, o, body] of list) if (want ? want.split(',').some(w => name.includes(w)) : true) await rig.test(name, o, body);
await rig.close();
console.log(`${rig.bad ? `실패 ${rig.bad}건` : '모두 통과'} (${Math.round((performance.now() - t0) / 1000)}초)`);
process.exit(rig.bad ? 1 : 0);
