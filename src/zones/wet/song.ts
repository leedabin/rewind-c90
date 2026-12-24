import type { SongScore } from '../../engine/types.ts';

/** 습식 보관고: 물에 잠긴 덥. 마림바가 드문드문 울리고 빈자리는 메아리와 물방울이 채운다 */
export const song: SongScore = {
  bpm: 68,
  swing: 0.12,
  room: 0.7,
  ch: {
    a: [
      [43, 58, 62, 65, 67],
      [43, 58, 62, 65, 67],
      [39, 58, 62, 63, 67],
      [41, 57, 60, 65, 69],
    ],
    b: [
      [36, 58, 60, 63, 67],
      [43, 58, 62, 65, 67],
      [39, 58, 62, 63, 67],
      [38, 57, 60, 62, 66],
    ],
  },
  mel: {
    a: 'r/4 D5/2 r/2 F5/2 r/2 G5/4 r/8 Bb5/2 A5/2 F5/4 r/4 G5/2 r/2 Bb5/2 r/2 D6/4 C6/6 A5/2 F5/8',
    b: 'D5/4 G5/4 A5/4 Bb5/4 A5/4 G5/12 Bb5/4 G5/4 F5/4 Eb5/4 F#5/8 A5/8',
  },
  lead: [{ inst: 'marimba', p: '', g: 0.32, echo: 0.55, wet: 0.4 }],
  parts: {
    bass: { inst: 'dub', p: 'r---..r.--..f-..|r---..r.--..t-l-', g: 0.34 },
    skank: { inst: 'organ', p: '....x.......x...|....x.......x.x.', g: 0.04, echo: 0.45, pan: -0.3 },
    kick: { inst: 'kick', p: '........x.......', g: 0.5 },
    rim: { inst: 'rim', p: '........x.......|........x.....,.', g: 0.2, echo: 0.5 },
    hat: { inst: 'hat', p: '..,...x...,...x,', g: 0.05, pan: 0.3 },
    drip: {
      inst: 'drip',
      p: '5.........3.....|......6.........|..4..........2..|.........7......',
      g: 0.09,
      pan: 0.55,
      echo: 0.5,
      wet: 0.6,
      calm: 1,
    },
    pad: { inst: 'deep', p: '-', g: 0.05, wet: 0.6, calm: 1 },
  },
  form: [
    { c: 'a', off: ['kick', 'rim', 'skank'] },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a', off: ['bass'] },
    { c: 'b', m: 'b' },
    { c: 'a', off: ['skank', 'hat'] },
    { c: 'b', m: 'b', off: ['kick', 'rim'] },
  ],
};
