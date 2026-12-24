/** 앱 전체가 함께 보는 상태. 규칙(sim)과 화면(ren)을 여기서 잇는다. */
import type { Sim } from '../engine/sim.ts';
import type { Renderer } from '../view/render.ts';
import { migrate } from '../engine/save.ts';
import type { Save } from '../engine/types.ts';

export type Mode = 'boot' | 'title' | 'play' | 'end';
export type Action = 'jump' | 'spin' | 'dash' | 'rew' | 'drop' | 'map';
export interface Options {
  music: boolean;
  sound: boolean;
  shake: boolean;
  /** 0 끔, 1 약하게, 2 보통, 3 강하게 */
  rumble: number;
  keys: Record<Action, string[]>;
  pads: Record<Action, number[]>;
}
export const KEYS0: Options['keys'] = {
  jump: ['Space', 'KeyZ'],
  spin: ['KeyX', 'KeyJ'],
  dash: ['KeyC', 'KeyK', 'ShiftLeft'],
  rew: ['KeyV', 'KeyL'],
  drop: ['KeyF', 'KeyH'],
  map: ['KeyM', 'Tab'],
};
/** 표준 배치의 버튼 번호: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 View */
export const PADS0: Options['pads'] = { jump: [0], spin: [2], dash: [1, 5, 7], rew: [3, 6], drop: [4], map: [8] };

/** 진행 프로필 세 개. 프로필은 게임 하나의 처음부터 끝까지이고, 그 안의 재생 덱 녹음과는 다른 것이다 */
export const PROFILES = 3;
const SLOT = (i: number) => `rewind-c90-p${i + 1}`,
  CUR = 'rewind-c90-cur',
  OLD = 'rewind-c90-save',
  OPT = 'rewind-c90-opt',
  GO = 'rewind-c90-go';

const read = (k: string) => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? 'null');
  } catch {
    return null;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* 저장이 막힌 브라우저에서도 플레이는 된다 */
  }
};

function options(): Options {
  const o = { music: true, sound: true, shake: true, rumble: 2, ...read(OPT) };
  if (typeof o.rumble === 'boolean') o.rumble = o.rumble ? 2 : 0;
  return { ...o, keys: { ...KEYS0, ...o.keys }, pads: { ...PADS0, ...o.pads } };
}
export const app = {
  sim: null as unknown as Sim,
  /** 메뉴에서 규칙을 건드렸을 때, 그 사이에 생긴 사건을 화면과 소리에 전한다 */
  after() {},
  ren: null as unknown as Renderer,
  mode: 'boot' as Mode,
  /** 열려 있는 화면. 키 입력은 여기로 간다 */
  overlay: null as { key?(code: string): void; card?: boolean } | null,
  opt: options(),
  /** 지금 쓰는 프로필. 개발용 시작이면 null이고, 이때는 아무것도 저장하지 않는다 */
  slot: 0 as number | null,
};
const drop = (k: string) => {
  try {
    localStorage.removeItem(k);
  } catch {
    /* 위와 같음 */
  }
};
// 프로필이 생기기 전의 저장은 1번 프로필이 된다
{
  const old = read(OLD);
  if (old?.got && !read(SLOT(0))) write(SLOT(0), old);
  if (old && read(SLOT(0))) drop(OLD);
}
/** 시작한 적이 있는 프로필만 돌려준다 */
export const loadSave = (i: number): Save | null => {
  const raw = read(SLOT(i));
  return raw?.got ? migrate(raw) : null;
};
export const profiles = () => Array.from({ length: PROFILES }, (_, i) => loadSave(i));
export const lastSlot = (chosen: boolean) => {
  const n = Number(read(CUR) ?? 0),
    all = profiles();
  if (chosen) return n; // 빈 프로필을 골라 들어왔다
  return all[n] ? n : Math.max(0, all.findIndex(Boolean));
};
export const persist = () => {
  if (app.slot !== null) write(SLOT(app.slot), app.sim.save);
};
export const wipeProfile = (i: number) => drop(SLOT(i));
/** 프로필을 바꿔 다시 연다. 새로 고친 뒤 제목 화면을 건너뛰고 곧바로 시작한다 */
export function switchProfile(i: number) {
  persist();
  app.slot = null;
  write(CUR, i);
  try {
    sessionStorage.setItem(GO, '1');
  } catch {
    /* 제목 화면부터 시작한다 */
  }
  location.reload();
}
export const useSlot = (i: number) => {
  app.slot = i;
  write(CUR, i);
};
export const takeGo = () => {
  try {
    const v = sessionStorage.getItem(GO);
    sessionStorage.removeItem(GO);
    return !!v;
  } catch {
    return false;
  }
};
export const saveOptions = () => write(OPT, app.opt);

export const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export function setMode(m: Mode) {
  app.mode = m;
  document.body.className = m;
}
