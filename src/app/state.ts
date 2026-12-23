/** 앱 전체가 함께 보는 상태. 규칙(sim)과 화면(ren)을 여기서 잇는다. */
import type { Sim } from '../engine/sim.ts';
import type { Renderer } from '../view/render.ts';
import { migrate } from '../engine/save.ts';
import type { Save } from '../engine/types.ts';

export type Mode = 'boot' | 'title' | 'play' | 'end';
export interface Options {
  music: boolean;
  sound: boolean;
  shake: boolean;
  rumble: boolean;
}
const KEY = 'rewind-c90-save',
  OPT = 'rewind-c90-opt';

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

export const app = {
  sim: null as unknown as Sim,
  ren: null as unknown as Renderer,
  mode: 'boot' as Mode,
  /** 열려 있는 화면. 키 입력은 여기로 간다 */
  overlay: null as { key?(code: string): void; card?: boolean } | null,
  opt: { music: true, sound: true, shake: true, rumble: true, ...read(OPT) } as Options,
};
export const loadSave = (): Save | null => {
  const raw = read(KEY);
  return raw?.got ? migrate(raw) : null;
};
export const persist = () => write(KEY, app.sim.save);
export const wipeSave = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* 위와 같음 */
  }
};
export const saveOptions = () => write(OPT, app.opt);

export const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export function setMode(m: Mode) {
  app.mode = m;
  document.body.className = m;
}
