import type { SongScore } from '../../engine/types.ts';

/** 메탈 코어: 쇳덩이를 두드리는 공장. 일그러진 베이스가 쉬지 않고 돈다. 데키의 선율도 여기서는 금관의 행진곡이 된다 */
export const song: SongScore = {
  bpm: 132,
  room: 0.35,
  ch: {
    a: [
      [38, 57, 62, 65],
      [38, 57, 62, 65],
      [39, 58, 63, 67],
      [37, 55, 61, 64],
    ],
    b: [
      [38, 57, 62, 65],
      [46, 58, 62, 65],
      [43, 58, 62, 67],
      [45, 57, 61, 64],
    ],
  },
  mel: {
    a: 'D5/3 D5/3 E5/2 F5/4 r/4 A4/3 A4/3 D5/2 A4/4 r/4 Eb5/3 Eb5/3 F5/2 G5/4 Eb5/4 E5/8 C#5/8',
    b: 'A4/4 D5/4 E5/4 F5/4 F5/6 D5/2 Bb5/8 G5/4 Bb5/4 A5/4 G5/4 A5/8 E5/4 C#5/4',
  },
  lead: [{ inst: 'brass', p: '', g: 0.13, wet: 0.35 }],
  parts: {
    bass: { inst: 'grind', p: 'r.rrr.r.r.rrr.ol|r.rrr.r.r.rrf.ol', g: 0.13 },
    kick: { inst: 'kick', p: 'x...x...x...x.x.', g: 0.48 },
    snare: { inst: 'snare', p: '....x.......x...|....x.......x.,x', g: 0.3, wet: 0.2 },
    anvil: { inst: 'anvil', p: 'x..x..x.........|......x..x..x...', g: 0.07, pan: 0.5, wet: 0.4 },
    pipe: { inst: 'pipe', p: '..x.,.x.,.x.,.x,', g: 0.07, pan: -0.45 },
    drone: { inst: 'deep', p: '-', g: 0.06, wet: 0.4, calm: 1 },
    pulse: { inst: 'digi', p: '0...2...1...2...', g: 0.03, pan: 0.2, calm: 1 },
  },
  form: [
    { c: 'a', off: ['snare', 'anvil'] },
    { c: 'a' },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a', off: ['pipe'] },
    { c: 'b', m: 'b' },
    { c: 'b', m: 'b', off: ['bass', 'kick'] },
  ],
};
