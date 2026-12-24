import type { SongScore } from '../../engine/types.ts';

/** 하역 갑판: 느긋하게 흔들리는 펑크. 전기 피아노와 튕기는 베이스, 휘파람 같은 선율. 처음 만나는 곳이라 가장 따뜻하다 */
export const song: SongScore = {
  bpm: 96,
  swing: 0.22,
  room: 0.25,
  ch: {
    a: [
      [45, 60, 64, 67, 71],
      [38, 60, 64, 66, 69],
      [45, 60, 64, 67, 71],
      [38, 60, 64, 66, 69],
    ],
    b: [
      [41, 57, 60, 64, 69],
      [43, 59, 62, 64, 67],
      [40, 59, 62, 64, 67],
      [45, 60, 64, 67, 69],
    ],
  },
  mel: {
    a: 'r/2 E5/2 G5/1 A5/3 G5/2 E5/2 r/4 r/2 D5/2 E5/1 F#5/3 E5/2 D5/2 r/4 r/2 E5/2 G5/1 A5/3 C6/2 A5/2 r/4 A5/3 G5/3 E5/2 D5/4 r/4',
    a2: 'r/2 E5/2 G5/1 A5/3 G5/2 E5/2 r/4 r/2 F#5/2 A5/1 B5/3 A5/2 F#5/2 r/4 C6/3 B5/3 A5/2 G5/2 E5/2 r/4 D5/2 E5/2 F#5/2 A5/6 r/4',
    b: 'E5/4 A5/4 B5/4 C6/4 B5/6 A5/2 G5/8 E5/4 G5/4 A5/4 B5/4 A5/12 r/4',
  },
  lead: [{ inst: 'whistle', p: '', g: 0.16, echo: 0.2, wet: 0.3 }],
  parts: {
    keys: { inst: 'epiano', p: 'x..x..-...x.-...|x..x..-...x...x.', g: 0.08, wet: 0.2, pan: -0.2, calm: 1 },
    bass: { inst: 'slap', p: 'r..r..o.r-.f.o.l|r..r..o.r-.t.f.l', g: 0.34 },
    kick: { inst: 'kick', p: 'x.....x..xx.....|x.....x..x....x.', g: 0.5 },
    snare: { inst: 'snare', p: '....x..,.,..x...|....x..,.,..x..,', g: 0.28 },
    hat: { inst: 'hat', p: 'x.x.x.x,x.x.x.o.', g: 0.08, pan: 0.25 },
    clav: { inst: 'clav', p: '..2...4..3..2.1.|..2...4..5..3.2.', g: 0.05, pan: 0.45 },
  },
  form: [
    { c: 'a', off: ['clav'] },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a2' },
    { c: 'b', m: 'b', off: ['clav'] },
    { c: 'a', m: 'a' },
    { c: 'a', off: ['keys'] },
    { c: 'b', m: 'b' },
    { c: 'a', off: ['kick', 'snare', 'bass'] },
  ],
};
