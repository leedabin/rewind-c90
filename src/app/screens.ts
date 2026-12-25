/** 플레이를 멈추고 여는 화면: 카드, 일시정지, 지도, 믹스테이프, 아카이브, 인트로와 엔딩 */
import { ABILITIES } from '../abilities/index.ts';
import type { AbilityId, ModId, SongId } from '../engine/types.ts';
import { MODS } from '../items/mods.ts';
import { SONGS, SONG_IDS } from '../songs/index.ts';
import { SCENES, sceneOpen } from '../story/board.ts';
import { LOGS } from '../story/logs.ts';
import { play, setMusic, setMuted, setTheme } from '../view/audio.ts';
import { kg } from '../view/glyph.ts';
import { BOSS_TEXT } from '../zones/core/boss.ts';
import { ENEMIES, ZONES } from '../zones/index.ts';
import { HAPTICS, rumble } from './haptics.ts';
import { toast } from './hud.ts';
import { applyBinds, bind, capture, clearPressed, input, padText, releaseAll } from './input.ts';
import { drawMap } from './map.ts';
import { DIARY } from '../story/diary.ts';
import { PARCELS } from '../story/parcels.ts';
import { MINIS } from '../zones/minis/index.ts';
import { codeName, padIcon } from '../view/glyph.ts';
import {
  $,
  type Action,
  app,
  esc,
  KEYS0,
  PADS0,
  persist,
  PROFILES,
  profiles,
  saveOptions,
  setMode,
  switchProfile,
  wipeProfile,
} from './state.ts';

const pressFocused = () => (document.activeElement as HTMLElement | null)?.click?.();
export function show(html: string, key: (code: string) => void, cls = '') {
  const o = $('#over');
  o.innerHTML = html;
  o.className = 'on ' + cls;
  app.overlay = { key };
  releaseAll();
  o.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
  return o;
}
export function close() {
  capture.on = null;
  $('#over').className = '';
  $('#over').innerHTML = '';
  app.overlay = null;
  clearPressed();
}
export const quit = () => {
  play('ui');
  close();
};
/** Esc는 닫고, 나머지 키는 고른 버튼을 누른다 */
export const panelKeys = (c: string) => (c === 'Escape' ? quit() : pressFocused());

export function card(d: { kind: string; title: string; sub: string; body: string; act?: string; twice?: boolean; tap?: boolean }) {
  const t0 = performance.now(),
    done = () => {
      if (performance.now() - t0 > 450) quit();
    };
  const o = show(
    `<div class="card k-${d.kind}"><div class="lab"><h2>${esc(d.title)}</h2><em>${esc(d.sub)}</em></div><div class="win"><u></u><u></u></div><p>${esc(d.body)}</p>${d.act ? `<div class="kk${d.tap ? ' tap' : ''}">${kg(d.act)}${d.twice ? kg(d.act) : ''}</div>` : ''}<button>계속</button></div>`,
    done,
  );
  app.overlay!.card = true; // 아이템 카드는 잠깐이라 음악을 끊지 않는다
  o.querySelector('button')!.onclick = done;
}

export const applyOptions = () => {
  setMusic(app.opt.music);
  setMuted(!app.opt.sound);
  if (app.ren) app.ren.noShake = !app.opt.shake;
};

// ---------------------------------------------------------------- 일시정지
const CONTROLS: [string, string][] = [
  ['move', '이동'],
  ['jump', '점프'],
  ['spin', '스핀'],
  ['dash', '빨리감기'],
  ['rew', '되감기'],
  ['drop', '드롭'],
  ['up', '재생 덱'],
  ['down', '앉아서 듣기'],
  ['map', '지도'],
  ['pause', '일시정지'],
];
const RUMBLE_SAYS: Record<string, string> = {
  sent: '신호를 보냈습니다. 떨리지 않으면 USB 케이블로 연결해 다시 시험해 보세요.',
  none: '이 브라우저와 패드 조합은 진동을 지원하지 않습니다. Chrome이나 Edge에서 열어 보세요.',
  fail: '브라우저가 진동 요청을 거절했습니다. USB 연결이나 Chrome을 써 보세요.',
  nopad: '먼저 패드를 연결하고 아무 버튼이나 누르세요.',
};
const RUMBLE = ['끔', '약하게', '보통', '강하게'];
/** 장치마다 여는 화면. 메뉴에 칸이 없는 장치는 적지 않는다 */
const OPEN: Partial<Record<ModId, () => void>> = {
  map: () => openMap(),
  mixer: () => openMix(),
  scope: () => openArchive('scope'),
  manual: () => openArchive('manual'),
  slides: () => openArchive('slides'),
  diary: () => openArchive('diary'),
};
export function openPause() {
  const { sim } = app,
    mods = sim.save.mods;
  play('ui');
  $('#rewp').hidden = true;
  const menu = (Object.keys(MODS) as ModId[]).filter(k => k in OPEN).map(k => [k, OPEN[k]!] as const);
  const known = CONTROLS.filter(
    ([k]) => !(k === 'map' && !mods.map) && !(k === 'drop' && !mods.mixer) && !(['rew', 'dash'].includes(k) && !sim.abil[k as AbilityId]),
  );
  const o = show(
    `<div class="panel pause"><h2>일시정지 ${app.slot === null ? '' : `<em>프로필 ${app.slot + 1}</em>`}</h2><button id="go">계속하기</button>
    <div class="slots">${menu.map(([k]) => (mods[k] ? `<button data-m="${k}">${MODS[k].gives}</button>` : `<button class="slot" data-e="${k}" aria-disabled="true">빈 슬롯</button>`)).join('')}</div>
    <p class="note slotnote" aria-live="polite" hidden></p>
    <div class="two"><button id="op">옵션</button><button id="ky">조작 설정</button></div>
    <button id="wd">마지막 녹음 지점으로</button><button id="pf">프로필과 새 게임</button>
    <div class="keys">${known.map(([k, n]) => `<span>${kg(k)}${n}</span>`).join('')}</div><p class="note padnote">${esc(padText())}</p></div>`,
    panelKeys,
  );
  const q = <T extends HTMLElement>(s: string) => o.querySelector<T>(s)!;
  q('#go').onclick = quit;
  for (const [k, open] of menu) {
    const b = q(`[data-m=${k}]`);
    if (b) b.onclick = open;
  }
  o.querySelectorAll<HTMLElement>('[data-e]').forEach(b => {
    b.onclick = () => {
      play('clang');
      q('.slotnote').hidden = false;
      q('.slotnote').textContent = '맞는 장치를 아직 찾지 못했다. 방송국 어딘가에 있다.';
    };
  });
  q('#op').onclick = () => openOptions();
  q('#ky').onclick = () => openKeys();
  q('#wd').onclick = () => {
    close();
    sim.respawn();
    app.after();
  };
  q('#pf').onclick = () => openProfiles(openPause);
}
const backTo = (f: () => void) => (c: string) => (c === 'Escape' ? f() : pressFocused());

function openOptions(focus = '') {
  const { opt } = app;
  play('ui');
  const row = (id: string, name: string, v: string) => `<button data-o="${id}">${name}<b>${v}</b></button>`,
    on = (v: boolean) => (v ? '켬' : '끔');
  const o = show(
    `<div class="panel"><h2>옵션</h2>${row('music', '음악', on(opt.music))}${row('sound', '소리', on(opt.sound))}${row('shake', '화면 흔들림', on(opt.shake))}${row('rumble', '패드 진동', RUMBLE[opt.rumble])}
    <button id="ot">진동 시험하기</button><p class="note hapnote" aria-live="polite" hidden></p><button id="x">돌아가기</button></div>`,
    backTo(openPause),
  );
  o.querySelectorAll<HTMLElement>('[data-o]').forEach(b => {
    b.onclick = () => {
      const k = b.dataset.o as 'music' | 'sound' | 'shake' | 'rumble';
      if (k === 'rumble') opt.rumble = (opt.rumble + 1) % 4;
      else opt[k] = !opt[k];
      saveOptions();
      applyOptions();
      openOptions(k);
      if (k === 'rumble' && opt.rumble) rumble(HAPTICS.hurt[0], 5);
    };
  });
  o.querySelector<HTMLElement>('#ot')!.onclick = async () => {
    const n = o.querySelector<HTMLElement>('.hapnote')!;
    n.hidden = false;
    n.textContent = '맞았을 때의 진동을 보내는 중…';
    n.textContent = RUMBLE_SAYS[input.state === 'on' ? await rumble(HAPTICS.hurt[0], 9, true) : 'nopad'] ?? '다시 눌러 주세요.';
  };
  o.querySelector<HTMLElement>('#x')!.onclick = openPause;
  if (focus) o.querySelector<HTMLElement>(`[data-o=${focus}]`)?.focus({ preventScroll: true });
}

const ACTIONS: [Action, string][] = [
  ['jump', '점프'],
  ['spin', '스핀'],
  ['dash', '빨리감기 (대시)'],
  ['rew', '되감기'],
  ['drop', '드롭'],
  ['map', '지도'],
];
function openKeys(focus = '') {
  const { opt } = app;
  play('ui');
  const o = show(
    `<div class="panel keyset"><h2>조작 설정</h2><p class="note keynote" aria-live="polite">바꿀 칸을 고르고 새 버튼을 누르세요. 다른 동작이 쓰던 버튼이면 서로 맞바뀝니다.</p>
    <div class="kgrid"><span></span><em>키보드</em><em>게임패드</em>${ACTIONS.map(
      ([a, n]) =>
        `<span>${n}</span><button data-b="keys:${a}">${opt.keys[a].map(c => `<kbd>${esc(codeName(c))}</kbd>`).join('')}</button><button data-b="pads:${a}">${opt.pads[a].map(padIcon).join('')}</button>`,
    ).join('')}</div>
    <p class="note">이동은 방향키(WASD)와 왼쪽 스틱, 일시정지는 Esc와 Menu 버튼으로 고정입니다.</p>
    <div class="two"><button id="df">처음 설정으로</button><button id="x">돌아가기</button></div></div>`,
    backTo(openPause),
  );
  const note = o.querySelector<HTMLElement>('.keynote')!;
  o.querySelectorAll<HTMLElement>('[data-b]').forEach(b => {
    b.onclick = () => {
      if (capture.on) return;
      const [dev, a] = b.dataset.b!.split(':') as ['keys' | 'pads', Action],
        name = ACTIONS.find(q => q[0] === a)![1];
      if (dev === 'pads' && input.state !== 'on') {
        play('clang');
        note.textContent = '게임패드를 연결하고 아무 버튼이나 한 번 누른 뒤 다시 고르세요.';
        return;
      }
      b.classList.add('wait');
      b.textContent = '누르세요…';
      note.textContent = `${name}: 새 ${dev === 'keys' ? '키를' : '버튼을'} 누르세요. ${dev === 'keys' ? 'Esc' : 'Menu 버튼'}로 취소합니다.`;
      // 이 칸을 고른 바로 그 입력이 새 버튼으로 잡히지 않게 한 박자 뒤에 듣는다
      setTimeout(() => {
        if (!b.isConnected) return;
        capture.on = {
          dev: dev === 'keys' ? 'key' : 'pad',
          done(v) {
            if (v !== null) bind(dev, a, v);
            releaseAll();
            openKeys(b.dataset.b);
          },
        };
      }, 120);
    };
  });
  o.querySelector<HTMLElement>('#df')!.onclick = () => {
    opt.keys = { ...KEYS0 };
    opt.pads = { ...PADS0 };
    saveOptions();
    applyBinds();
    openKeys();
  };
  o.querySelector<HTMLElement>('#x')!.onclick = openPause;
  if (focus) o.querySelector<HTMLElement>(`[data-b="${focus}"]`)?.focus({ preventScroll: true });
}

/** 진행 프로필: 따로 키우는 게임 세 개. 빈 칸을 고르면 새 게임이 시작된다 */
export function openProfiles(from: () => void, start?: (i: number) => void) {
  persist();
  play('ui');
  const all = profiles(),
    clock = (t: number) => `${Math.floor(t / 3600)}시간 ${Math.floor((t % 3600) / 60)}분`;
  const o = show(
    `<div class="panel profs"><h2>진행 프로필</h2><div class="pcols">${all
      .map((s, i) => {
        if (!s)
          return `<div><button class="prof empty" data-pf="${i}"><i>${i + 1}</i><b>빈 프로필</b><small>새 게임을 시작한다</small></button></div>`;
        const r = app.sim.W.rooms[s.deck ?? 'dock'],
          pct = Math.round((Object.keys(s.visited).length / app.sim.totals.rooms) * 100);
        return `<div><button class="prof" data-pf="${i}" style="--z:${ZONES[r.zone].mapColor}"><i>${i + 1}</i><b>${ZONES[r.zone].name}</b><small>${esc(r.name)}</small>
        <span class="pabil">${Object.entries(ABILITIES)
          .map(([k, a]) => `<u style="background:${s.abil[k as AbilityId] ? a.col : 'transparent'}"></u>`)
          .join('')}</span>
        <small>방 ${pct}% · 소포 ${Object.keys(s.sent).length}/${PARCELS.length}</small><small>${clock(s.time)}</small>${i === app.slot ? '<em>지금 진행 중</em>' : ''}</button><button class="del" data-del="${i}">지우기</button></div>`;
      })
      .join('')}</div><button id="x">돌아가기</button></div>`,
    backTo(from),
  );
  o.querySelectorAll<HTMLElement>('[data-pf]').forEach(b => {
    b.onclick = () => {
      const i = Number(b.dataset.pf);
      if (i === app.slot && app.mode === 'play') return quit();
      if (start) start(i);
      else switchProfile(i);
    };
  });
  o.querySelectorAll<HTMLElement>('[data-del]').forEach(b => {
    b.onclick = () => {
      const i = Number(b.dataset.del);
      if (!b.dataset.sure) {
        b.dataset.sure = '1';
        b.textContent = '정말 지울까요?';
        return;
      }
      wipeProfile(i);
      if (i !== app.slot) return openProfiles(from, start);
      // 지금 하던 것을 지웠다. 같은 자리에서 새로 시작한다
      app.slot = null;
      switchProfile(i);
    };
  });
  o.querySelector<HTMLElement>('#x')!.onclick = from;
  const cur = app.slot ?? 0;
  o.querySelector<HTMLElement>(`[data-pf="${cur < PROFILES ? cur : 0}"]`)?.focus({ preventScroll: true });
}
function need(k: ModId) {
  if (app.sim.save.mods[k]) return true;
  play('clang');
  if (!app.overlay) toast(`${MODS[k].gives}: 빈 슬롯`, '방송국 어딘가에 맞는 장치가 있다', 'bad');
  return false;
}

// ---------------------------------------------------------------- 지도
export function openMap() {
  if (!need('map')) return;
  play('ui');
  const { sim } = app,
    s = sim.save,
    tot = sim.totals,
    outside = sim.got('log:5');
  const o = show(
    `<div class="panel map"><h2>${outside ? 'C-90 · SIDE A' : 'C-90 중계국'}</h2><canvas width="1120" height="560"></canvas>
    <div class="stat"><span>방 <b>${Object.keys(s.visited).length}/${tot.rooms}</b></span><span>상자 <b>${sim.count('crate')}/${tot.crates}</b></span><span>녹음 <b>${sim.count('log')}/${tot.logs}</b></span><span>배터리 칸 <b>${sim.count('cell')}/${tot.cells}</b></span><span>소포 <b>${sim.count('parcel')}/${tot.parcels}</b></span><span>배송 도장 <b>${sim.stamps}</b></span><span>쓰러짐 <b>${s.deaths}</b></span></div><button>닫기</button></div>`,
    quit,
  );
  o.querySelector('button')!.onclick = quit;
  drawMap(o.querySelector('canvas')!, sim, outside);
}

// ---------------------------------------------------------------- 믹스테이프
export function openMix(focus?: SongId, note = '') {
  if (!need('mixer')) return;
  play('ui');
  const { sim } = app,
    m = sim.save.mix,
    edit = !!sim.deck,
    left = m.cap - sim.mixLen(),
    title = sim.title;
  const makeTitle = (k: SongId) => {
    sim.mixTitle(k);
    persist();
    openMix(k, `타이틀곡: ${SONGS[k].name}`);
  };
  const row = (k: SongId) => {
    const t = SONGS[k],
      n = m.order.indexOf(k),
      on = n >= 0;
    return `<button data-song="${k}" aria-pressed="${on}" ${edit ? '' : 'aria-disabled="true"'}><s style="background:${t.col}">${n === 0 ? '★' : on ? '✓' : '+'}</s><span><b>${esc(t.name)} <small>${t.len}분</small></b><small>${esc(t.look)}: ${esc(t.passive)}</small><small>${kg('drop')} ${esc(t.drop)}: ${esc(t.dropText)}</small></span></button>`;
  };
  const help = edit
    ? `누르면 끼우고 뺍니다. 끼운 곡의 동그라미를 누르거나 ${input.state === 'on' ? kg('spin') : '<kbd>T</kbd>'} 버튼을 누르면 타이틀곡(★)이 됩니다.`
    : '편집은 재생 덱 앞에서만 할 수 있습니다.';
  const o = show(
    `<div class="panel mix"><h2>믹스테이프 <em>C-${m.cap}</em></h2>
    <div class="mixtop"><img alt="장착한 모습의 데키" src="${app.ren.dekkiPic()}"><div><p class="note">끼운 곡은 <b>항상 작동하고 데키의 몸에 보입니다.</b> 타이틀곡은 녹음 레벨이 가득 찼을 때 ${kg('drop')} 버튼으로 터뜨립니다.</p>
    <div class="strip">${m.order.map(k => `<i style="flex:${SONGS[k].len};background:${SONGS[k].col}"><b>${k === title ? '★ ' : ''}${esc(SONGS[k].name)}</b><u>${SONGS[k].len}분</u></i>`).join('')}${left ? `<i class="e" style="flex:${left}"><b>빈 구간</b><u>${left}분</u></i>` : ''}</div>
    <p class="note mixmsg" aria-live="polite">${note || help}</p></div></div>
    <div class="trk">${SONG_IDS.filter(k => m.own[k])
      .map(row)
      .join('')}</div>
    <button id="x">닫기</button></div>`,
    c => {
      const k = (document.activeElement as HTMLElement | null)?.dataset.song as SongId | undefined;
      if (c === 'Escape') {
        persist();
        quit();
      } else if (c === 'KeyT') {
        if (k && edit && sim.has(k)) makeTitle(k);
      } else pressFocused();
    },
  );
  o.querySelectorAll<HTMLElement>('[data-song]').forEach(b => {
    b.onclick = ev => {
      const k = b.dataset.song as SongId;
      if (!edit) return play('clang');
      if (sim.has(k) && k !== sim.title && (ev.target as HTMLElement).closest('s')) return makeTitle(k);
      if (sim.mixToggle(k) === 'full') {
        play('clang');
        return openMix(k, `${SONGS[k].name}은 ${SONGS[k].len}분이 필요한데 ${left}분 남았습니다. 다른 곡을 먼저 빼세요.`);
      }
      sim.shield = false;
      persist();
      openMix(k);
    };
  });
  o.querySelector<HTMLElement>('#x')!.onclick = () => {
    persist();
    quit();
  };
  (focus ? o.querySelector<HTMLElement>(`[data-song="${focus}"]`) : o.querySelector<HTMLElement>('.trk button'))?.focus({
    preventScroll: true,
  });
}

// ---------------------------------------------------------------- 아카이브
type Tab = 'scope' | 'manual' | 'slides' | 'diary';
const photos: Record<string, string> = {};
export function openArchive(tab?: Tab, sel = 0) {
  const { sim, ren } = app,
    s = sim.save;
  const tabs = (
    [
      ['scope', '적'],
      ['manual', '능력'],
      ['slides', '이야기'],
      ['diary', '일지'],
    ] as [Tab, string][]
  ).filter(([k]) => s.mods[k]);
  if (!tabs.length) return void need('scope');
  const cur: Tab = tab && s.mods[tab] ? tab : tabs[0][0];
  play('ui');
  const pic = (src: string, cls = '') => `<div class="pic ${cls}"><img src="${src}" alt=""></div>`;
  const items: { name: string; open: boolean; body(): string }[] =
    cur === 'scope'
      ? [
          ...Object.entries(ENEMIES).map(([k, e]) => [k, e.text] as const),
          ...Object.entries(MINIS).map(([k, m]) => [k, m.text] as const),
          ['boss', BOSS_TEXT] as const,
        ].map(([k, t]) => {
          const n = s.codex[k] ?? 0,
            goal = 'need' in t ? (t.need ?? 5) : 5;
          return {
            name: t.name,
            open: n > 0,
            body: () =>
              `${pic(ren.portrait(k))}<h3>${esc(t.name)}</h3><p class="def">${esc(t.def)}</p><p>${esc(t.desc)}</p><p class="wk">통하는 공격 ${t.weak.map(w => kg(w)).join('')}</p><p class="more">${n >= goal ? esc(t.more) : `뒷이야기까지 ${goal - n}번 더 처치`}</p><p class="note">처치 ${n}회</p>`,
          };
        })
      : cur === 'manual'
        ? [
            {
              name: '테이프 스핀',
              act: 'spin',
              desc: '목도리를 풀어 몸 둘레로 휘두른다.',
              tips: ['노이즈 탄에 맞춰 쓰면 쏜 적에게 되돌아간다', '떨어지는 중에 쓰면 낙하가 잠깐 느려진다'],
              open: true,
            },
            ...Object.entries(ABILITIES).map(([k, a]) => ({ ...a, open: !!s.abil[k as AbilityId] })),
          ].map(a => ({
            name: a.name,
            open: a.open,
            body: () =>
              `<div class="big${'tap' in a && a.tap ? ' tap' : ''}">${kg(a.act)}</div><h3>${esc(a.name)}</h3><p>${esc(a.desc)}</p>${a.tips.length ? `<p class="def">여백의 메모</p><ul>${a.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`,
          }))
        : cur === 'diary'
          ? [
              ...DIARY.map(e => ({
                name: e.t,
                open: !!e.on(s),
                body: () => `<div class="memo"><h3>${esc(e.t)}</h3><p>${esc(e.d)}</p></div>`,
              })),
              ...PARCELS.map((p, i) => ({
                name: `답장: ${p.to}`,
                open: !!s.sent[i],
                body: () => `<div class="memo"><h3>${esc(p.to)}</h3><p class="def">${esc(p.item)}</p><p>${esc(p.reply)}</p></div>`,
              })),
            ]
          : SCENES.map((q, i) => ({
              name: q.t,
              open: sceneOpen(q, s),
              body: () =>
                `${pic((photos[i] ??= ren.scenePic(q.at, q.nul)), 'wide')}<h3>${i + 1}. ${esc(q.t)}</h3><p>${esc(q.d)}</p>${q.log !== undefined ? `<p class="more">${esc(LOGS[q.log][0])}<br>${esc(LOGS[q.log][1])}</p>` : ''}`,
            }));
  const q = items[sel] ?? items[0],
    locked = {
      scope: '아직 처치하지 않은 결함입니다.',
      manual: '찢겨 나간 쪽입니다. 능력을 얻으면 채워집니다.',
      slides: '이 칸에 끼울 슬라이드가 없습니다.',
      diary: '아직 쓰지 않은 쪽입니다.',
    }[cur];
  const o = show(
    `<div class="panel arc"><div class="tabs">${tabs.map(([k, n]) => `<button data-tab="${k}" aria-pressed="${k === cur}">${n}</button>`).join('')}<span>${items.filter(i => i.open).length}/${items.length}</span></div>
    <div class="cols"><div class="list">${items.map((i, n) => `<button data-n="${n}" aria-pressed="${i === q}">${i.open ? esc(i.name) : '???'}</button>`).join('')}</div>
    <div class="det">${q.open ? q.body() : `<div class="pic none">?</div><h3>기록 없음</h3><p>${locked}</p>`}</div></div><button id="x">닫기</button></div>`,
    panelKeys,
  );
  o.querySelectorAll<HTMLElement>('[data-tab]').forEach(b => {
    b.onclick = () => openArchive(b.dataset.tab as Tab);
  });
  o.querySelectorAll<HTMLElement>('[data-n]').forEach(b => {
    b.onclick = () => openArchive(cur, Number(b.dataset.n));
  });
  o.querySelector<HTMLElement>('#x')!.onclick = quit;
  const f = o.querySelector<HTMLElement>(`[data-n="${items.indexOf(q)}"]`)!;
  f.focus({ preventScroll: true });
  f.scrollIntoView({ block: 'nearest' });
}

// ---------------------------------------------------------------- 인트로와 엔딩
/** 한 글자씩 찍는다. 돌려준 함수를 부르면 끝까지 한꺼번에 보인다. */
function typewriter(el: HTMLElement, lines: string[], done: () => void) {
  let i = 0,
    j = 0,
    id = 0;
  const line = (s: string) => {
    const p = document.createElement('p');
    p.textContent = s;
    el.append(p);
    return p;
  };
  const step = () => {
    if (i >= lines.length) return done();
    if (j === 0) line('');
    el.lastElementChild!.textContent = lines[i].slice(0, ++j);
    if (j % 2) play('type');
    const end = j >= lines[i].length;
    if (end) {
      i++;
      j = 0;
    }
    id = window.setTimeout(step, end ? 620 : 36);
  };
  step();
  return () => {
    clearTimeout(id);
    el.innerHTML = '';
    lines.forEach(line);
    i = lines.length;
    done();
  };
}
function terminal(lines: string[], after: string, button: string, onDone: () => void, onEnd?: (o: HTMLElement) => void) {
  let ended = false;
  const o = show(`<div class="crt"><div class="txt"></div>${after}<button>건너뛰기</button></div>`, () => go(), 'black'),
    b = o.querySelector('button')!;
  const finish = typewriter(o.querySelector('.txt')!, lines, () => {
    ended = true;
    b.textContent = button;
    onEnd?.(o);
  });
  const go = () => (ended ? onDone() : finish());
  b.onclick = go;
}
export function intro(onDone: () => void) {
  terminal(
    [
      '디지털 기록은 하룻밤에 0이 됐다. 명령 하나가 모든 사본을 지웠다.',
      '선반 위의 테이프만 남았다. 테이프는 하나씩 손에 넣어야 지울 수 있으니까.',
      '방송국 C-90. 한쪽 면에 45분, 양면 90분. 남은 목소리는 이제 손으로 나른다.',
      '배달 로봇 데키의 가슴 안에서, 마지막 테이프가 돌고 있다.',
    ],
    '',
    '출발',
    () => {
      play('respawn');
      close();
      onDone();
    },
  );
}
export function ending() {
  const { sim } = app,
    s = sim.save,
    tot = sim.totals,
    crates = sim.count('crate') / tot.crates;
  const score = +(crates >= 0.95) + +(sim.count('log') === tot.logs) + +(s.deaths <= 10) + +(s.time < 3600),
    rank = ['TYPE I', 'TYPE I', 'TYPE II', 'TYPE IV', 'MASTER TAPE'][score];
  setMode('end');
  play('deck');
  terminal(
    [
      'NULL은 데키를 지우려 했다. 지워지지 않았다. 가슴 뒤쪽의 탭이 부러져 있었다.',
      '데키의 가슴에서 테이프가 돌기 시작했다.',
      '“아, 아. 이거 녹음되는 거 맞지?”',
      '“별일은 없고, 오늘 저녁은 카레야. 밖에 비 온다.”',
      '“그냥, 네가 이걸 들으면 좋겠어서.”',
      '소리는 별 사이로 흘러갔다. 누군가 듣고 있었다.',
    ],
    `<div class="res" hidden><h2>SIDE A 끝</h2><div class="stat"><span>시간 <b>${Math.floor(s.time / 60)}분 ${String(Math.floor(s.time % 60)).padStart(2, '0')}초</b></span><span>쓰러짐 <b>${s.deaths}</b></span><span>되감기 <b>${s.rewinds}</b></span><span>상자 <b>${Math.round(crates * 100)}%</b></span><span>녹음 <b>${sim.count('log')}/${tot.logs}</b></span></div><div class="rank">${rank}</div><p>오른쪽 문이 열렸다. 테이프를 뒤집으면 SIDE B가 이어진다.</p></div>`,
    '계속 탐험하기',
    () => {
      close();
      setMode('play');
      setTheme(sim.room.zone);
    },
    o => {
      o.querySelector<HTMLElement>('.res')!.hidden = false;
    },
  );
}
