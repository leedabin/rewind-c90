/** 저장 형식. 모양을 바꿀 때는 SAVE_VERSION을 올리고 migrate에 옮기는 법을 적는다. */
import type { AbilityId, Save, SongId } from './types.ts';

export const SAVE_VERSION = 4;

export const newSave = (): Save => ({
  v: SAVE_VERSION,
  abil: {},
  cells: 4,
  got: {},
  visited: {},
  deck: null,
  time: 0,
  deaths: 0,
  reels: 0,
  bank: 0,
  kills: 0,
  rewinds: 0,
  done: false,
  mods: {},
  mix: { own: {}, order: [], cap: 30 },
  codex: {},
  seen: {},
  used: {},
  skill: {},
  hard: {},
  scarf: 0,
  spent: 0,
  up: {},
  sent: {},
  heard: 0,
});

/** v1은 물건의 위치가 곧 이름이었다. 중요한 물건은 뜻으로 이름을 바꾸고, 상자와 릴은 새 지도에서 다시 놓인다. */
const V1_ITEMS: Record<string, string> = {
  'dock:log@54,6': 'log:0',
  'deck2:log@12.5,9': 'log:1',
  'server:log@10,9': 'log:2',
  'deck3:log@27,8': 'log:3',
  'secret2:log@28,9': 'log:4',
  'dish:log@2,3': 'log:5',
  'dock:mod@57.6,3': 'mod:map',
  'deck1:mod@17,3': 'mod:mixer',
  'belt:mod@58.2,3': 'mod:scope',
  'archive:mod@9.4,3': 'mod:manual',
  'deck2:mod@8,3': 'mod:slides',
  'belt:track@35,10': 'track:bass',
  'archive:track@26,9': 'track:magnet',
  'deck2:track@11.3,9': 'track:blank',
  'server:track@31.2,6': 'track:cancel',
  'tunnel:track@39.2,7': 'track:echo',
  'deck3:track@26,8': 'track:lull',
  'deck1:spool@25,10': 'spool:a',
  'shaft:spool@24.3,10': 'spool:b',
  'secret1:cell@3,9': 'cell:a',
  'secret2:cell@26.5,9': 'cell:b',
  'dish:scarf@26,3': 'scarf:a',
  'arena:ff': 'arena:ff',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function migrate(raw: any): Save {
  const base = newSave();
  if (!raw || typeof raw !== 'object') return base;
  // v2 -> v3: 정비, 소포, 가슴속 녹음이 새로 생겼다. 나머지는 그대로다
  // v3 -> v4: 덱 이동이 보상이 됐다. 이미 덱 사이를 오가던 저장은 그대로 쓰게 둔다
  if (raw.v === 2 || raw.v === 3 || raw.v === SAVE_VERSION) {
    const s: Save = { ...base, ...raw, v: SAVE_VERSION, mix: { ...base.mix, ...raw.mix }, mods: { ...raw.mods } };
    if (raw.v === 3 && Object.keys(s.visited).filter(r => /^deck|^archive$|^tunnel$/.test(r)).length > 1) s.mods.travel = 1;
    return s;
  }

  const s = base;
  for (const k of [
    'cells',
    'time',
    'deaths',
    'reels',
    'bank',
    'kills',
    'rewinds',
    'done',
    'codex',
    'seen',
    'used',
    'skill',
    'hard',
    'scarf',
  ] as const)
    if (raw[k] !== undefined) (s as unknown as Record<string, unknown>)[k] = raw[k];
  for (const a of ['rew', 'dash', 'dbl'] as AbilityId[]) if (raw.abil?.[a]) s.abil[a] = 1;
  for (const id of Object.keys(raw.got ?? {})) if (V1_ITEMS[id]) s.got[V1_ITEMS[id]] = 1;
  s.visited = { ...raw.visited };
  s.deck = raw.deck?.room ?? null;
  if (raw.mix) s.mix = { own: { ...raw.mix.own }, order: [...(raw.mix.order ?? [])], cap: raw.mix.cap ?? 30 };
  // 장치가 아이템이 되기 전의 저장은 지도와 믹서를 이미 가진 것으로 본다
  if (raw.mods) s.mods = { ...raw.mods };
  else if (s.time > 5) {
    s.mods = { map: 1, mixer: 1 };
    s.mix.own.up = 1;
    if (!s.mix.order.includes('up' as SongId)) s.mix.order.unshift('up');
  }
  return s;
}
