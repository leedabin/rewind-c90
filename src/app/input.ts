/** 키보드, 게임패드, 터치를 하나의 입력으로 모은다. 메뉴 조작도 여기서 화면으로 넘긴다. */
import type { Input } from '../engine/types.ts';
import { initAudio } from '../view/audio.ts';
import { G, refresh } from '../view/glyph.ts';
import { app } from './state.ts';

const KEYS: Record<string, string> = {
  ArrowLeft: 'l',
  KeyA: 'l',
  ArrowRight: 'r',
  KeyD: 'r',
  ArrowUp: 'u',
  KeyW: 'u',
  ArrowDown: 'd',
  KeyS: 'd',
  Space: 'jump',
  KeyZ: 'jump',
  KeyX: 'spin',
  KeyJ: 'spin',
  KeyC: 'dash',
  KeyK: 'dash',
  ShiftLeft: 'dash',
  KeyV: 'rew',
  KeyL: 'rew',
  KeyF: 'drop',
  KeyH: 'drop',
};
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
const buttons = () => [...document.querySelectorAll<HTMLElement>(app.overlay ? '#over button' : '.btns button')].filter(b => !b.hidden);
function moveFocus(d: number) {
  const bs = buttons();
  if (!bs.length) return;
  const n = bs[(bs.indexOf(document.activeElement as HTMLElement) + d + bs.length) % bs.length];
  n.focus();
  if (n.dataset.n !== undefined) n.click(); // 목록은 옮기는 것만으로 내용이 보인다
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

/** 표준 배치: A 점프, X 스핀, B/RB/RT 빨리감기, Y/LT 되감기, LB 드롭, Menu 일시정지, View 지도 */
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
    jump: b(0),
    spin: b(2),
    dash: b(1) || b(5) || b(7),
    rew: b(3) || b(6),
    drop: b(4),
    start: b(9),
    map: b(8),
  };
  const now: Flags = { ...pad, back: b(1) },
    hit = (k: string) => now[k] && !was[k];
  if (Object.keys(now).some(hit)) {
    setLast('pad');
    initAudio();
  }
  if (app.overlay) {
    const tabs = [...document.querySelectorAll<HTMLElement>('#over [data-tab]')];
    if (tabs.length > 1 && (hit('l') || hit('r')))
      tabs[(tabs.findIndex(q => q.getAttribute('aria-pressed') === 'true') + (hit('r') ? 1 : -1) + tabs.length) % tabs.length].click();
    else if (hit('d')) moveFocus(1);
    else if (hit('u')) moveFocus(-1);
    else if (hit('jump')) app.overlay.key?.('Space');
    else if (hit('spin')) app.overlay.key?.('KeyT');
    else if (hit('back') || hit('start') || hit('map')) app.overlay.key?.('Escape');
  } else if (app.mode === 'title') {
    if (hit('d') || hit('r')) moveFocus(1);
    else if (hit('u') || hit('l')) moveFocus(-1);
    else if (hit('jump') || hit('start'))
      (document.activeElement?.closest('.btns') ? (document.activeElement as HTMLElement) : buttons()[0]).click();
  } else if (app.mode === 'play') {
    if (hit('start')) actions.pause();
    else if (hit('map')) actions.map();
    else for (const k of ['jump', 'spin', 'dash', 'drop', 'u', 'd']) if (hit(k)) pressed[k] = 1;
  }
  was = now;
}

/** 이번 프레임의 입력. 누른 순간(...P)은 한 번만 전달된다. */
export function take(): Input & { mixP: boolean } {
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
    mixP: !!pressed.d,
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
  addEventListener('keydown', e => {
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
      if (e.code === 'ArrowDown' || e.code === 'ArrowUp') moveFocus(e.code === 'ArrowDown' ? 1 : -1);
      if (['Space', 'Enter', 'KeyZ', 'KeyX', 'KeyT', 'Escape'].includes(e.code)) {
        app.overlay.key?.(e.code);
        e.preventDefault();
      }
    } else if (app.mode === 'title') {
      if (e.code.startsWith('Arrow')) moveFocus(1);
      else if (e.code === 'Space' || e.code === 'KeyZ') (buttons().find(b => b === document.activeElement) ?? buttons()[0]).click();
    } else if (app.mode === 'play') {
      if (e.code === 'KeyM' || e.code === 'Tab') {
        e.preventDefault();
        actions.map();
      }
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
