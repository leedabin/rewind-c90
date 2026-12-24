import type { SongDef } from './song.ts';

export const lull: SongDef = {
  name: '자장가',
  len: 14,
  col: '#a48cf0',
  passive: '릴 28개마다 체력이 찬다',
  look: '떠다니는 음표',
  drop: '느린 밤',
  dropText: '6초 동안 데키만 빼고 세상이 느려진다',
  dur: 6,
  give: { reels: 28 },
  burst: { slow: 0.3 },
  sound: { notes: [84, 79, 76, 72], soft: true, muffle: 700 },
  dim: 0.7,
};
