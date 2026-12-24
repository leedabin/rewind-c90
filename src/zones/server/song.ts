import type { SongScore } from '../../engine/types.ts';

/** 크롬 서버실: 차갑고 곧은 기계 음악. 선율이 나오면 곧바로 그 복사본이 뒤따른다(더빙). 그래서 한 번도 혼자 울리지 않는다 */
export const song: SongScore = {
  bpm: 122,
  room: 0.3,
  ch: {
    a: [
      [40, 59, 64, 67, 71],
      [40, 59, 64, 67, 71],
      [41, 57, 60, 64, 69],
      [38, 57, 62, 65, 69],
    ],
    b: [
      [36, 55, 60, 64, 67],
      [38, 57, 62, 66, 69],
      [40, 59, 64, 67, 71],
      [40, 59, 64, 67, 71],
    ],
  },
  mel: {
    a: 'E5/2 r/2 B5/2 r/2 G5/2 r/2 A5/2 r/2 B5/2 r/2 G5/2 r/2 E5/4 r/4 C6/2 r/2 A5/2 r/2 E5/2 r/2 A5/2 r/2 D5/2 r/2 F5/2 r/2 A5/4 r/4',
    b: 'B4/4 E5/4 F#5/4 G5/4 F#5/8 D5/4 A4/4 B4/4 E5/4 F#5/4 B5/4 G5/12 r/4',
  },
  lead: [
    { inst: 'chip', p: '', g: 0.075, pan: -0.55 },
    { inst: 'chip', p: '', g: 0.04, lag: 6, pan: 0.6, wet: 0.4 },
  ],
  parts: {
    arp: { inst: 'digi', p: '0246135702461357', g: 0.036, echo: 0.25, pan: 0.2, calm: 1 },
    pad: { inst: 'glassPad', p: '-', g: 0.03, wet: 0.5, calm: 1 },
    bass: { inst: 'acid', p: 'r.r.r.o.r.r.r.o.|r.r.r.o.r.r.t.f.', g: 0.2 },
    kick: { inst: 'kick', p: 'x...x...x...x...', g: 0.52 },
    clap: { inst: 'clap', p: '....x.......x...', g: 0.2, wet: 0.2 },
    hat: { inst: 'hat', p: ',.x.,.x.,.x.,.xx', g: 0.09 },
    blip: { inst: 'blip', p: 'x.....x.........|..........x..x..|x.....x...x.....|................', g: 0.05, pan: 0.7, echo: 0.3 },
  },
  form: [
    { c: 'a', off: ['bass', 'clap'] },
    { c: 'a', off: ['clap'] },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a' },
    { c: 'b', m: 'b' },
    { c: 'b', m: 'b', off: ['kick', 'clap', 'bass'] },
    { c: 'a', m: 'a', off: ['pad'] },
    { c: 'a', off: ['kick'] },
  ],
};
