/** 키보드, 게임패드, 터치를 하나의 입력으로 모은다. 메뉴 조작도 여기서 화면으로 넘긴다. */
import type { Input } from '../engine/types.ts';
import { initAudio } from '../view/audio.ts';
import { G, refresh, setBinds } from '../view/glyph.ts';
import { type Action, app, saveOptions } from './state.ts';

/** 바꿀 수 없는 키. 나머지는 설정(app.opt.keys)에서 온다 */
const FIXED: Record<string, string> = {
  ArrowLeft: 'l',
  KeyA: 'l',
  ArrowRight: 'r',
  KeyD: 'r',
  ArrowUp: 'u',
  KeyW: 'u',
  ArrowDown: 'd',
  KeyS: 'd',
};
let KEYS: Record<string, string> = {};
/** 설정이 바뀔 때마다 부른다 */
export function applyBinds() {
  KEYS = { ...FIXED };
  for (const a in app.opt.keys) for (const c of app.opt.keys[a as Action]) KEYS[c] = a;
  setBinds(app.opt.keys, app.opt.pads);
  refresh();
}
/** 누르는 대로 받아 적는 중. 키 설정 화면이 건다 */
export const capture = { on: null as null | { dev: 'key' | 'pad'; done(v: string | number | null): void } };
/** 새 버튼을 배정한다. 다른 동작이 쓰던 버튼이면 서로 맞바꾼다 */
export function bind(dev: 'keys' | 'pads', a: Action, v: string | number) {
  const m = app.opt[dev] as Record<Action, (string | number)[]>,
    was = m[a][0];
  for (const k in m) {
    if (k === a) continue;
    const q = m[k as Action].filter(c => c !== v);
    m[k as Action] = q.length ? q : [was];
  }
  m[a] = [v];
  saveOptions();
  applyBinds();
}
type Flags = Record<string, boolean | number | undefined>;
const held: Flags = {},
  touch: Flags = {};
let pad: Flags = {},
  was: Flags = {};
export const pressed: Flags = {};

/** 입력이 화면 쪽에 부탁하는 일. main.ts가 채운다. */
export const actions = { pause() {}, map() {}, archive() {}, toast(_a: string, _b: string) {} };
export const input = {
  last: 'key' as 'key' | 'pad',
  pad: null as Gamepad | null,
  state: 'none' as 'none' | 'on' | 'blocked' | 'unsupported',
  name: '',
};

export const padText = () =>
  ({
    on: `게임패드 연결됨: ${input.name}`,
    blocked: '이 화면에서는 게임패드가 차단되어 있습니다. 새 탭에서 열어 보세요.',
    unsupported: '이 브라우저는 게임패드를 지원하지 않습니다.',
    none: '게임패드: 기기에 연결한 뒤 아무 버튼이나 누르세요.',
  })[input.state];

const playing = () => app.mode === 'play' && !app.overlay;
const buttons = () =>
  [...document.querySelectorAll<HTMLElement>(app.overlay ? '#over button' : '.btns button')].filter(b => b.offsetParent);
/** 누른 방향에 실제로 놓여 있는 버튼으로 옮긴다. 가로로 놓인 것은 좌우로, 세로로 놓인 것은 위아래로 */
function moveFocus(dx: number, dy: number) {
  const bs = buttons(),
    cur = document.activeElement as HTMLElement;
  if (!bs.length) return;
  let to: HTMLElement | undefined;
  if (!bs.includes(cur)) to = bs[0];
  else {
    const a = cur.getBoundingClientRect(),
      ax = a.left + a.width / 2,
      ay = a.top + a.height / 2;
    let best = 1e9,
      far = 0;
    for (const b of bs) {
      if (b === cur) continue;
      const q = b.getBoundingClientRect(),
        // 넓은 버튼에서는 가장 가까운 지점을 본다
        x = dx ? q.left + q.width / 2 - ax : Math.max(q.left - ax, 0, ax - q.right),
        y = q.top > ay ? q.top - ay : q.bottom < ay ? q.bottom - ay : 0,
        along = dx ? x * dx : y * dy,
        off = Math.abs(dx ? y : x);
      if (along > 6 && (!dx || off < 4) && along + off * 2.5 < best) {
        best = along + off * 2.5;
        to = b;
      } else if (dy && best === 1e9 && -along - off * 2.5 > far) {
        far = -along - off * 2.5;
        to = b; // 끝에서는 반대쪽 끝으로
      }
    }
  }
  if (!to) return;
  to.focus({ preventScroll: true });
  to.scrollIntoView({ block: 'nearest' });
  if (to.dataset.n !== undefined) to.click(); // 목록은 옮기는 것만으로 내용이 보인다
}
/** 좌우: 탭이 있는 화면에서는 탭을 넘긴다 */
function menuMove(dx: number, dy: number) {
  const tabs = [...document.querySelectorAll<HTMLElement>('#over [data-tab]')];
  if (dx && tabs.length > 1)
    tabs[(tabs.findIndex(q => q.getAttribute('aria-pressed') === 'true') + dx + tabs.length) % tabs.length].click();
  else moveFocus(dx, dy);
}
const setLast = (k: 'key' | 'pad') => {
  input.last = k;
};
function setPad(state: typeof input.state, name = '') {
  if (input.state === state && input.name === name) return;
  const before = input.state;
  input.state = state;
  input.name = name;
  document.querySelectorAll('.padnote').forEach(e => {
    e.textContent = padText();
  });
  G.pad = state === 'on'; // 패드가 연결돼 있는 동안 모든 안내를 패드 아이콘으로
  refresh();
  if (state === 'on' && app.mode === 'play') actions.toast('게임패드 연결', name);
  if (before === 'on') {
    input.pad = null;
    setLast('key');
    if (playing()) actions.pause();
  }
}

let again = 0;
/** 이동, Menu(일시정지)는 고정이고 나머지 버튼은 설정(app.opt.pads)을 따른다 */
export function readPad() {
  if (!navigator.getGamepads) return setPad('unsupported');
  let list: Gamepad[];
  try {
    list = [...navigator.getGamepads()].filter((q): q is Gamepad => !!q?.connected);
  } catch {
    pad = was = {};
    return setPad('blocked');
  }
  const busy = (q: Gamepad) => q.buttons.some(b => b.pressed);
  const p =
    list.find(q => q.index === input.pad?.index && !list.some(o => o !== q && busy(o) && !busy(q))) ??
    list.find(busy) ??
    list.find(q => q.mapping === 'standard') ??
    list[0];
  pad = {};
  if (!p) {
    was = {};
    return setPad('none');
  }
  input.pad = p;
  setPad(
    'on',
    p.id
      .replace(/\s*\(.*$/, '')
      .trim()
      .slice(0, 40) || '컨트롤러',
  );
  const b = (i: number) => !!p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.35),
    [x = 0, y = 0] = p.axes;
  pad = {
    l: x < -0.35 || b(14),
    r: x > 0.35 || b(15),
    u: y < -0.6 || b(12),
    d: y > 0.6 || b(13),
    start: b(9),
  };
  for (const a in app.opt.pads) pad[a] = app.opt.pads[a as Action].some(b);
  if (capture.on?.dev === 'pad') {
    const n = p.buttons.findIndex((q, k) => k !== 9 && k < 12 && (q.pressed || q.value > 0.5)),
      prev = was.raw as number;
    was = { raw: n };
    if (n >= 0 && prev === -1) {
      capture.on.done(n);
      capture.on = null;
      was = { ok: 1, x: 1, back: 1, start: 1, view: 1, raw: n };
    } else if (b(9)) {
      capture.on.done(null);
      capture.on = null;
      was = { start: 1 };
    }
    return;
  }
  // 메뉴에서는 설정과 상관없이 A로 고르고 B로 돌아간다
  const now: Flags = { ...pad, ok: b(0), x: b(2), back: b(1), view: b(8), raw: p.buttons.findIndex(q => q.pressed) },
    hit = (k: string) => now[k] && !was[k];
  if (Object.keys(now).some(k => k !== 'raw' && hit(k))) {
    setLast('pad');
    initAudio();
  }
  const dir = now.l ? [-1, 0] : now.r ? [1, 0] : now.u ? [0, -1] : now.d ? [0, 1] : null,
    fresh = ['l', 'r', 'u', 'd'].some(hit),
    t = performance.now(),
    step = dir && (fresh || t > again); // 누르고 있으면 이어서 움직인다
  if (step) again = t + (fresh ? 380 : 120);
  if (app.overlay) {
    if (step) menuMove(dir[0], dir[1]);
    else if (hit('ok')) app.overlay.key?.('Space');
    else if (hit('x')) app.overlay.key?.('KeyT');
    else if (hit('back') || hit('start') || hit('view')) app.overlay.key?.('Escape');
  } else if (app.mode === 'title') {
    if (step) moveFocus(dir[0], dir[1]);
    else if (hit('ok') || hit('start'))
      (document.activeElement?.closest('.btns') ? (document.activeElement as HTMLElement) : buttons()[0]).click();
  } else if (app.mode === 'play') {
    if (hit('start')) actions.pause();
    else if (hit('map')) actions.map();
    else for (const k of ['jump', 'spin', 'dash', 'drop', 'u', 'd']) if (hit(k)) pressed[k] = 1;
  }
  was = now;
}

/** 이번 프레임의 입력. 누른 순간(...P)은 한 번만 전달된다. */
export function take(): Input {
  const h = (k: string) => !!(held[k] || pad[k] || touch[k]);
  const o = {
    l: h('l'),
    r: h('r'),
    u: h('u'),
    d: h('d'),
    jump: h('jump'),
    rew: h('rew'),
    jumpP: !!pressed.jump,
    spinP: !!pressed.spin,
    dashP: !!pressed.dash,
    dropP: !!pressed.drop,
    useP: !!pressed.u,
  };
  clearPressed();
  return o;
}
export const clearPressed = () => {
  for (const k in pressed) delete pressed[k];
};
export const releaseAll = () => {
  for (const k in held) held[k] = 0;
};

export function bindInput() {
  applyBinds();
  addEventListener('keydown', e => {
    if (capture.on?.dev === 'key') {
      e.preventDefault();
      const c = capture.on;
      // 이동과 메뉴에 쓰는 키는 바꿀 수 없다
      if (e.code !== 'Escape' && (FIXED[e.code] || ['Enter', 'KeyP', 'KeyI'].includes(e.code))) return;
      capture.on = null;
      c.done(e.code === 'Escape' ? null : e.code);
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const a = KEYS[e.code];
    if (e.repeat) {
      if (a) e.preventDefault();
      return;
    }
    initAudio();
    setLast('key');
    if (a) {
      if (!held[a]) pressed[a] = 1;
      held[a] = 1;
      e.preventDefault();
    }
    if (app.overlay) {
      const m = FIXED[e.code];
      if (m) menuMove(m === 'l' ? -1 : m === 'r' ? 1 : 0, m === 'u' ? -1 : m === 'd' ? 1 : 0);
      if (['Space', 'Enter', 'KeyZ', 'KeyX', 'KeyT', 'Escape'].includes(e.code)) {
        app.overlay.key?.(e.code);
        e.preventDefault();
      }
    } else if (app.mode === 'title') {
      const m = FIXED[e.code];
      if (m) moveFocus(m === 'l' ? -1 : m === 'r' ? 1 : 0, m === 'u' ? -1 : m === 'd' ? 1 : 0);
      else if (e.code === 'Space' || e.code === 'KeyZ') (buttons().find(b => b === document.activeElement) ?? buttons()[0]).click();
    } else if (app.mode === 'play') {
      if (a === 'map') actions.map();
      if (e.code === 'KeyI') actions.archive();
      if (e.code === 'Escape' || e.code === 'KeyP') actions.pause();
    }
  });
  addEventListener('keyup', e => {
    const a = KEYS[e.code];
    if (a) held[a] = 0;
  });
  addEventListener('blur', () => {
    releaseAll();
    if (playing()) actions.pause();
  });
  addEventListener('contextmenu', e => e.preventDefault());
  if (matchMedia('(pointer:coarse)').matches) document.documentElement.classList.add('touch');
  document.querySelectorAll<HTMLElement>('[data-t]').forEach(b => {
    const k = b.dataset.t!,
      off = (e: Event) => {
        e.preventDefault();
        touch[k] = 0;
        b.classList.remove('on');
      };
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      initAudio();
      if (k === 'pause') return void (playing() && actions.pause());
      if (k === 'map') return void (playing() && actions.map());
      touch[k] = pressed[k] = 1;
      b.classList.add('on');
    });
    for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, off);
  });
}
