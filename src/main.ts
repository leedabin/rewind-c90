/** 시작점: 불러오기, 사건 배달, 게임 루프 */
import './app/style.css';
import { ABILITIES } from './abilities/index.ts';
import { rumble, HAPTICS } from './app/haptics.ts';
import { drawHud, toast } from './app/hud.ts';
import { actions, bindInput, clearPressed, padText, readPad, take } from './app/input.ts';
import { openDeck } from './app/decks.ts';
import { applyOptions, card, close, ending, intro, openArchive, openMap, openMix, openPause, openProfiles } from './app/screens.ts';
import { $, app, lastSlot, loadSave, persist, profiles, setMode, switchProfile, takeGo, useSlot } from './app/state.ts';
import { DIARY } from './story/diary.ts';
import { HEART, heartOpen } from './story/heart.ts';
import { PARCELS } from './story/parcels.ts';
import { MINIS } from './zones/minis/index.ts';
import { Sim } from './game/sim.ts';
import type { EventName, GameEvent } from './engine/events.ts';
import type { AbilityId, ModId, SongId } from './engine/types.ts';
import { one } from './engine/find.ts';
import { MODS } from './items/mods.ts';
import { SONGS, SONG_IDS } from './songs/index.ts';
import { LOGS } from './story/logs.ts';
import { holdMusic, initAudio, pauseAudio, play, setTheme } from './view/audio.ts';
import { refresh } from './view/glyph.ts';
import { Renderer } from './view/render.ts';
import { ENEMIES, ZONES } from './zones/index.ts';

const STEP = 1 / 60;
let acc = 0,
  last = 0,
  clock = 0,
  freeze = 0,
  calm = 0,
  saveT = 0,
  stepD = 0,
  frames = 0;
const prev = { x: 0, y: 0 };

/** 타격감을 위해 잠깐 멈추는 시간 */
const FREEZE: Partial<Record<EventName, number>> = {
  miniDead: 0.3,
  rubble: 0.05,
  kill: 0.055,
  bossHit: 0.06,
  hurt: 0.09,
  boom: 0.05,
  clang: 0.04,
  deflect: 0.04,
  drop: 0.13,
};

function onEvent(ev: GameEvent) {
  const { sim, ren } = app,
    s = sim.save;
  play(ev.type, ev);
  ren.event(ev);
  if (HAPTICS[ev.type]) rumble(...HAPTICS[ev.type]);
  freeze = Math.max(freeze, FREEZE[ev.type] ?? 0);
  switch (ev.type) {
    case 'rewEnd':
      calm = 0.45;
      break;
    case 'room':
      setTheme(sim.boss.on ? 'boss' : sim.mini ? 'mini' : ev.room.zone);
      say('');
      if (ev.fresh !== false) toast(ev.room.name, ZONES[ev.room.zone].tag + (ev.room.gray ? ' · 회색 맵' : ''));
      break;
    case 'dying':
      $('#rewp').hidden = !ev.can;
      break;
    case 'rewStart':
      $('#rewp').hidden = true;
      break;
    case 'dead':
      $('#rewp').hidden = true;
      $('#fade').className = 'on';
      persist();
      break;
    case 'respawn':
      $('#fade').className = '';
      toast('되감아서 다시', `쓰러진 횟수 ${s.deaths}`);
      break;
    case 'deck':
      persist();
      toast('녹음 완료', sim.room.name);
      break;
    case 'deckMenu':
      openDeck();
      break;
    case 'breaker':
      persist();
      toast(
        ev.on < ev.of ? `차단기 ${ev.on} / ${ev.of}` : '전원이 돌아왔다',
        ev.on < ev.of ? '아직 전기가 모자란다' : '멀리서 셔터가 말려 올라가는 소리가 난다',
        'good',
      );
      break;
    case 'stamp':
      persist();
      toast(`배송 완료 도장 ${ev.n}`, '이 방의 상자를 전부 열었다. 릴 +15', 'good');
      break;
    case 'crate':
      if (ev.n > 2) combo(ev.n);
      break;
    case 'rubble':
      persist();
      break;
    case 'parcel':
      persist();
      setTimeout(
        () =>
          card({
            kind: 'mod',
            title: '부치지 못한 소포',
            sub: `받는 사람: ${PARCELS[ev.n].to}`,
            body: `${PARCELS[ev.n].item} 재생 덱에서 부칠 수 있다.`,
          }),
        420,
      );
      break;
    case 'miniStart':
      setTheme('mini');
      toast(MINIS[ev.k].text.name, MINIS[ev.k].cry, 'bad');
      break;
    case 'miniDead':
      persist();
      setTheme(sim.room.zone);
      toast(`${MINIS[ev.k].text.name} 정지`, '쥐고 있던 것을 떨어뜨렸다', 'good');
      break;
    case 'sit': {
      const n = heartOpen(s),
        k = s.heard < n ? s.heard : Math.floor(sim.t / 9) % n;
      say(HEART[k]);
      break;
    }
    case 'stand':
      say('');
      break;
    case 'heard':
      if (s.heard < heartOpen(s)) {
        s.heard++;
        persist();
      }
      break;
    case 'ability': {
      persist();
      const a = ABILITIES[ev.a];
      setTimeout(
        () =>
          card({
            kind: ev.a,
            title: a.name,
            sub: a.keyName,
            body: a.planned ? a.desc : a.quote,
            act: a.planned ? undefined : a.act,
            twice: ev.a === 'dbl',
            tap: a.tap,
          }),
        420,
      );
      break;
    }
    case 'gotTrack': {
      persist();
      const k = ev.k,
        t = SONGS[k];
      setTimeout(
        () =>
          card({
            kind: 'log',
            title: `새 곡 “${t.name}”`,
            sub: `${t.len}분`,
            body:
              `${t.look}: ${t.passive}.` +
              (sim.has(k)
                ? ''
                : sim.save.mods.mixer
                  ? ' 테이프가 모자라 보관해 두었다. 재생 덱에서 바꿔 끼울 수 있다.'
                  : ' 아직 틀 장치가 없다. 잘 넣어 둔다.'),
          }),
        300,
      );
      break;
    }
    case 'mod': {
      persist();
      const m = MODS[ev.k];
      setTimeout(() => card({ kind: 'mod', title: m.name, sub: m.gives, body: m.desc, act: m.act }), 420);
      break;
    }
    case 'log':
      persist();
      setTimeout(() => card({ kind: 'log', title: LOGS[ev.n][0], sub: `녹음 ${ev.n + 1} / ${LOGS.length}`, body: LOGS[ev.n][1] }), 300);
      break;
    case 'spool':
      persist();
      toast(`테이프 연장: C-${s.mix.cap}`, '곡을 더 끼울 수 있다', 'good');
      break;
    case 'scarf':
      persist();
      toast('목도리 +1초', '감긴 만큼 되감을 수 있다', 'good');
      break;
    case 'cell':
      persist();
      toast('배터리 칸 +1', '최대 체력이 늘었다', 'good');
      break;
    case 'heal':
      toast('배터리 +1', ev.why === 'blank' ? '맞은 자리에 덮어썼다' : '릴 충전 완료', 'good');
      break;
    case 'guard':
      toast('노이즈 캔슬', '피해를 막았다', 'good');
      break;
    case 'hard':
      toast(`${ENEMIES[ev.kind].text.name}: 하이 바이어스`, '네가 익숙해진 만큼 이쪽도 빨라졌다. 릴 +3', 'bad');
      break;
    case 'codex': {
      const t = ENEMIES[ev.kind]?.text;
      if (t) toast(ev.n === 1 ? `도감 기록: ${t.name}` : `${t.name}의 뒷이야기 해제`, ev.n === 1 ? t.def : '적 도감에서 읽을 수 있다');
      break;
    }
    case 'lock':
      toast('격벽 폐쇄', '전부 지워야 열린다', 'bad');
      break;
    case 'unlock':
      toast('격벽 해제', '챔버가 열렸다', 'good');
      persist();
      break;
    case 'bossStart':
      setTheme('boss');
      toast('소거 헤드 NULL', '“아무도 듣지 않는 소리는 없는 소리다.”', 'bad');
      break;
    case 'bossDead':
      persist();
      setTheme('end');
      setTimeout(ending, 3300);
      break;
  }
}

/** 앉아서 듣는 동안 화면 아래에 뜨는 가슴속 목소리 */
function say(text: string) {
  const e = $('#say');
  e.textContent = text;
  e.className = text ? 'on' : '';
}
let comboTimer = 0;
function combo(n: number) {
  const e = $('#combo');
  e.textContent = `상자 ×${n}`;
  e.className = '';
  void e.offsetWidth;
  e.className = 'on';
  clearTimeout(comboTimer);
  comboTimer = window.setTimeout(() => (e.className = ''), 1300);
}
/** 새로 겪은 일이 있으면 일지에 한 줄이 늘었다고 알린다 */
function checkDiary() {
  const s = app.sim.save;
  DIARY.forEach((e, i) => {
    if (s.seen['diary:' + i] || !e.on(s)) return;
    s.seen['diary:' + i] = 1;
    if (i && s.mods.diary) toast('일지에 한 줄이 늘었다', `“${e.t}”`);
  });
}

function tick() {
  const { sim } = app,
    i = take(),
    p = sim.p;
  sim.jumpHeld = i.jump;
  prev.x = p.x;
  prev.y = p.y;
  sim.step(i, STEP);
  for (const e of sim.events.splice(0)) onEvent(e);
  const q = sim.p;
  if (q.ground && Math.abs(q.vx) > 2 && q.state === 'play' && (stepD += Math.abs(q.vx) * STEP) > 1.5) {
    stepD = 0;
    play('step');
  }
  if (q.state !== 'dying') $('#rewp').hidden = true;
  const bar = $('#rewbar'),
    on = q.state === 'rew';
  if (bar.hidden === on) bar.hidden = !on;
  if (on) {
    $('#rewsec').textContent = (sim.rewBack / 60).toFixed(1);
    $('#rewfill').style.width = `${(100 * sim.rewBack) / Math.max(1, sim.rewMax)}%`;
  }
  const d = one(sim.room, 'door', e => e.openT > 0);
  if (d && Math.floor(d.openT * 5) !== Math.floor((d.openT + STEP) * 5)) play('tick');
}
function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.1, (now - last) / 1000 || 0.016),
    playing = app.mode === 'play' && !app.overlay,
    idle = !!app.overlay && app.mode === 'play';
  last = now;
  readPad();
  holdMusic((idle && !app.overlay?.card) || (playing && app.sim.still > 0)); // 멈춘 동안에는 음악도 멎는다
  if (!idle) clock += dt;
  if (playing) {
    calm = Math.max(0, calm - dt); // 되감은 직후 잠깐 느리게 움직여 자세를 잡을 틈을 준다
    if (freeze > 0) freeze -= dt;
    else {
      acc += dt * (1 - 0.6 * Math.min(1, calm / 0.3));
      let n = 0;
      while (acc >= STEP && n++ < 6) {
        acc -= STEP;
        tick();
        if (freeze > 0 || app.overlay) break;
      }
      if (n > 6) acc = 0;
    }
    if ((saveT += dt) > 10) {
      saveT = 0;
      persist();
    }
    if (++frames % 3 === 0) drawHud();
    if (frames % 90 === 0) checkDiary();
  }
  app.ren.frame(app.mode === 'play' ? Math.min(1, acc / STEP) : 1, idle ? 0.0001 : dt, clock, {
    prev,
    title: app.mode === 'title' || app.mode === 'boot',
    noAdapt: idle || document.hidden,
  });
}

/** 개발용 시작: ?room=hull&at=10,3&abil=dash,dbl&songs=up,echo&mods=all&flow=100. 저장은 건드리지 않는다. */
function devStart(sim: Sim, q: URLSearchParams) {
  const s = sim.save,
    list = (k: string) => (q.get(k) ?? '').split(',').filter(Boolean);
  for (const a of list('abil')) s.abil[a as AbilityId] = 1;
  for (const m of list('mods')) for (const k of m === 'all' ? Object.keys(MODS) : [m]) s.mods[k as ModId] = 1;
  const songs = list('songs') as SongId[];
  if (songs.length) {
    s.mods.mixer = 1;
    s.mix.cap = 90;
    for (const k of songs) {
      s.mix.own[k] = 1;
      if (!s.mix.order.includes(k)) s.mix.order.push(k);
    }
  }
  for (const k of ['move', 'jump', 'spin', 'dash', 'rew', 'dbl']) s.used[k] = 1;
  const r = sim.W.rooms[q.get('room') ?? ''];
  if (r) {
    const [x, y] = q.get('at')?.split(',').map(Number) ?? [r.doors[0].at[0] - r.x, r.doors[0].at[1] - r.y];
    Object.assign(sim.p, { x: r.x + x, y: r.y + y, safe: [r.x + x, r.y + y] });
    sim.room = r;
    sim.resetRoom(r);
    s.visited[r.id] = 1;
  }
  sim.flow = Number(q.get('flow') ?? 0);
}

async function boot() {
  const paint = () => new Promise(r => setTimeout(r, 0)),
    bar = $('#bar'),
    q = new URLSearchParams(location.search),
    dev = q.has('room') || q.has('abil');
  await Promise.race([
    // 글꼴을 못 받아도 기본 글꼴로 시작한다
    Promise.allSettled([document.fonts.load('20px Galmuri11', '점프'), document.fonts.load('20px Michroma', 'C')]),
    new Promise(r => setTimeout(r, 4000)),
  ]);
  const any = !dev && profiles().some(Boolean),
    go1 = takeGo(),
    slot = dev ? null : lastSlot(go1),
    saved = slot === null ? null : loadSave(slot),
    sim = (app.sim = new Sim(saved));
  if (slot !== null) useSlot(slot);
  else app.slot = null;
  if (dev) devStart(sim, q);
  Object.assign(prev, { x: sim.p.x, y: sim.p.y });
  bar.style.width = '15%';
  await paint();
  const ren = (app.ren = new Renderer($<HTMLCanvasElement>('#cv'), sim));
  applyOptions();
  for (const k of ren.build()) {
    bar.style.width = `${15 + k * 80}%`;
    await paint();
  }
  ren.r.compile(ren.scene, ren.cam);
  bindInput();
  app.after = () => {
    for (const e of sim.events.splice(0)) onEvent(e);
    drawHud();
  };
  Object.assign(actions, { pause: openPause, map: openMap, archive: () => openArchive(), toast });
  addEventListener('resize', () => ren.resize());
  document.addEventListener('visibilitychange', () => {
    pauseAudio(document.hidden);
    if (document.hidden && app.mode === 'play' && !app.overlay) openPause();
  });
  refresh();

  setMode('title');
  const go = $('#start'),
    fresh = $('#fresh'),
    hasSave = !!saved && (!!saved.deck || Object.keys(saved.got).length > 0);
  // 프로필이 하나라도 있으면 고를 수 있다. 전부 비어 있으면 묻지 않고 1번으로 시작한다
  if (hasSave) go.textContent = `이어서 하기 (프로필 ${slot! + 1})`;
  fresh.hidden = !any;
  const enter = () => {
    setMode('play');
    clearPressed();
    toast(app.sim.room.name, ZONES[app.sim.room.zone].tag);
  };
  const begin = () => {
    initAudio();
    applyOptions();
    play('deck');
    setTheme(sim.room.zone);
    persist();
    if (hasSave || dev) enter();
    else intro(enter);
    drawHud();
  };
  go.onclick = begin;
  fresh.onclick = () =>
    openProfiles(
      () => {
        close();
        fresh.focus({ preventScroll: true });
      },
      i => {
        if (i !== slot) return switchProfile(i);
        close();
        begin();
      },
    );
  go.focus({ preventScroll: true });
  document.querySelectorAll('.padnote').forEach(e => {
    e.textContent = padText();
  });
  last = performance.now();
  requestAnimationFrame(loop);
  if (go1) begin(); // 프로필을 바꿔 들어왔다
  // 화면 검사 도구가 쓴다
  Object.assign(window, {
    game: {
      app,
      sim,
      ren,
      tick,
      onEvent,
      openMap,
      openMix,
      openPause,
      openArchive,
      close,
      setMode,
      drawHud,
      names: { foes: [...Object.keys(ENEMIES), ...Object.keys(MINIS), 'boss'], songs: SONG_IDS },
    },
  });
}
boot().catch(e => {
  console.error(e);
  $('#err').hidden = false;
  $('#err').textContent = `3D 화면을 시작하지 못했습니다. WebGL을 켠 최신 브라우저에서 다시 열어 주세요. (${e.message})`;
});
