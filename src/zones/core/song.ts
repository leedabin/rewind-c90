import type { SongScore } from '../../engine/types.ts';

/** 메탈 코어: 쇠를 두드리는 행진. 같은 음을 찍는 선율이 망치처럼 떨어지고, 후렴에서는 데키의 자장가가 금관의 군가처럼 일어선다 */
export const song: SongScore = {
  bpm: 156,
  room: 0.32,
  ch: {
    in: [
      [38, 57, 62, 65],
      [38, 57, 62, 65],
      [46, 58, 62, 65],
      [45, 57, 61, 64],
    ],
    a: [
      [38, 57, 62, 65],
      [38, 57, 62, 65],
      [46, 58, 62, 65],
      [36, 60, 64, 67],
      [38, 57, 62, 65],
      [38, 57, 62, 65],
      [43, 58, 62, 67],
      [45, 57, 61, 64],
    ],
    c: [
      [46, 58, 62, 65],
      [36, 60, 64, 67],
      [38, 57, 62, 65],
      [41, 57, 60, 65],
      [46, 58, 62, 65],
      [36, 60, 64, 67],
      [45, 57, 61, 64],
      [45, 57, 61, 64],
    ],
  },
  mel: {
    a: 'D5/3 D5/3 F5/2 A5/3 G5/3 F5/2 E5/3 F5/3 D5/2 A4/8 D5/3 D5/3 F5/2 Bb5/3 A5/3 F5/2 G5/3 A5/3 G5/2 E5/8 D5/3 D5/3 F5/2 A5/3 G5/3 F5/2 A5/3 C6/3 A5/2 D5/8 Bb5/3 A5/3 G5/2 D5/4 F5/4 E5/6 D5/2 C#5/8',
    c: 'A4/3 D5/3 E5/2 F5/8 G5/3 F5/3 E5/2 C5/8 A4/3 D5/3 E5/2 F5/4 A5/4 C6/6 A5/2 F5/8 D6/3 C6/3 Bb5/2 F5/8 E5/3 G5/3 C6/2 Bb5/4 G5/4 A5/6 G5/2 E5/8 C#5/4 E5/4 A5/8',
  },
  lead: [
    { inst: 'brass', p: '', g: 0.14, wet: 0.25 },
    { inst: 'hero', p: '', g: 0.08, pan: -0.2 },
    { inst: 'brass', p: '', g: 0.045, harm: 1, pan: 0.4 },
  ],
  parts: {
    bass: { inst: 'grind', p: 'r.rrr.rrr.rrr.rr|r.rrr.rrr.rrf.ol', g: 0.11 },
    kick: { inst: 'kick', p: 'x..xx...x..xx...|x..xx...x.xxx.x.', g: 0.48 },
    snare: { inst: 'snare', p: '....x.......x...|....x.......x.,x', g: 0.3, wet: 0.2 },
    anvil: { inst: 'anvil', p: 'x..x..x.........|......x..x..x...', g: 0.06, pan: 0.5, wet: 0.4 },
    pipe: { inst: 'pipe', p: '..x.,.x.,.x.,.x,', g: 0.055, pan: -0.45 },
    drone: { inst: 'deep', p: '-', g: 0.06, wet: 0.4, calm: 1 },
    pulse: { inst: 'digi', p: '0...2...1...2...', g: 0.03, pan: 0.2, calm: 1 },
  },
  form: [
    { c: 'in', once: 1, off: ['snare', 'bass'], fill: 1 },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a', off: ['pipe'], fill: 1 },
    { c: 'c', m: 'c' },
    { c: 'in', off: ['kick', 'snare'], fill: 1 },
    { c: 'c', m: 'c', fill: 1 },
  ],
};
