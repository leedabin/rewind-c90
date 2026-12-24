import type { SongDef } from './song.ts';

export const cancel: SongDef = {
  name: '노이즈 캔슬',
  len: 12,
  col: '#25c2b5',
  passive: '피해를 한 번 막고 14초 뒤 다시 찬다',
  look: '몸을 감싼 막',
  drop: '무음',
  dropText: '4초 동안 탄과 레이저를 포함한 모든 피해를 지운다',
  dur: 4,
  give: { guard: 14 },
  burst: { safe: true, mute: true },
  sound: { notes: [60, 67], soft: true, muffle: 350 },
  dim: 0.45,
};
