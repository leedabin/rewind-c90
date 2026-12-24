/** 저장 형식. 모양을 바꿀 때는 SAVE_VERSION을 올리고 STEPS에 한 단계를 더한다. */
import type { Save } from '../engine/types.ts';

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

// 옛 저장은 모양을 믿을 수 없다. 옮기는 동안에만 느슨하게 다룬다
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Raw = Record<string, any>;

/** v1 → v2: 물건에 뜻으로 된 이름이 생겼고, 메뉴 장치가 아이템이 됐다 */
function v1to2(raw: Raw): Raw {
  const keep = ['cells', 'time', 'deaths', 'reels', 'bank', 'kills', 'rewinds', 'done', 'codex', 'seen', 'used', 'skill', 'hard', 'scarf'],
    s: Raw = Object.fromEntries(keep.filter(k => raw[k] !== undefined).map(k => [k, raw[k]]));
  s.abil = Object.fromEntries(['rew', 'dash', 'dbl'].filter(a => raw.abil?.[a]).map(a => [a, 1]));
  s.got = Object.fromEntries(
    Object.keys(raw.got ?? {})
      .filter(id => V1_ITEMS[id])
      .map(id => [V1_ITEMS[id], 1]),
  );
  s.visited = { ...raw.visited };
  s.deck = raw.deck?.room ?? null;
  s.mix = { own: { ...raw.mix?.own }, order: [...(raw.mix?.order ?? [])], cap: raw.mix?.cap ?? 30 };
  // 장치가 아이템이 되기 전의 저장은 지도와 믹서를 이미 가진 것으로 본다
  if (raw.mods) s.mods = { ...raw.mods };
  else if (s.time > 5) {
    s.mods = { map: 1, mixer: 1 };
    s.mix.own.up = 1;
    if (!s.mix.order.includes('up')) s.mix.order.unshift('up');
  }
  return s;
}

/**
 * 한 버전씩 올리는 단계. STEPS[n]은 v(n)을 v(n+1)로 바꾼다.
 * 저장 모양을 바꿀 때: SAVE_VERSION을 올리고, 여기에 한 단계를 더하고, tests/saves에 바꾸기 전 모양의 예시를 넣는다.
 * 새로 생긴 칸은 newSave의 기본값이 채우므로 적지 않아도 된다. 이미 있는 단계는 고치지 않는다.
 */
const STEPS: Record<number, (s: Raw) => Raw> = {
  1: v1to2,
  // 정비, 소포, 가슴속 녹음이 새로 생겼다. 기본값이면 된다
  2: s => s,
  // 덱 이동이 보상이 됐다. 이미 덱 사이를 오가던 저장은 그대로 쓰게 둔다
  3: s => {
    const decks = Object.keys(s.visited ?? {}).filter(r => /^deck|^archive$|^tunnel$/.test(r));
    return decks.length > 1 ? { ...s, mods: { ...s.mods, travel: 1 } } : s;
  },
};

export function migrate(raw: unknown): Save {
  const base = newSave();
  if (!raw || typeof raw !== 'object') return base;
  let s = raw as Raw;
  // v1에는 번호가 없었다. 더 새로운 버전에서 온 저장은 아는 칸만 쓴다
  for (let v = Number(s.v) || 1; v < SAVE_VERSION; v++) {
    const step = STEPS[v];
    if (!step) throw new Error(`저장 v${v}을 올리는 단계가 없다`);
    s = step(s);
  }
  return { ...base, ...s, v: SAVE_VERSION, mix: { ...base.mix, ...s.mix } } as Save;
}
