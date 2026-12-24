import type { SongScore } from '../../engine/types.ts';

/** 무향 녹음실: 피아노 한 대와 심장 소리뿐. 게임 전체에서 유일하게 잔향이 없어서, 음이 끝나면 정말로 아무것도 남지 않는다 */
export const song: SongScore = {
  bpm: 80,
  room: 0,
  ch: {
    a: [
      [36, 55, 60, 63],
      [44, 56, 60, 63],
      [41, 53, 56, 60],
      [43, 55, 59, 62],
      [36, 55, 60, 63],
      [44, 56, 60, 63],
      [41, 56, 60, 65],
      [43, 55, 59, 62],
    ],
  },
  mel: {
    a: 'G4/4 r/4 G4/2 r/6 Eb5/6 D5/2 C5/4 r/4 Ab4/4 r/4 C5/4 r/4 B4/8 r/8 G4/4 r/4 C5/2 r/2 D5/2 r/2 Eb5/6 F5/2 G5/4 r/4 F5/4 Eb5/2 r/2 C5/4 r/4 D5/8 r/8',
    b: 'G4/4 C5/4 D5/4 Eb5/4 Eb5/6 D5/2 C5/4 r/4 F5/4 Eb5/4 D5/4 C5/4 D5/8 r/8 G4/4 C5/4 D5/4 Eb5/4 G5/6 F5/2 Eb5/4 C5/4 F5/4 Ab5/4 G5/4 F5/4 D5/8 r/8',
  },
  mel2: {
    b: 'r/8 G4/4 r/4 r/8 Ab4/4 r/4 r/8 Ab4/4 r/4 r/4 B4/4 G4/4 r/4 r/8 G4/4 r/4 r/8 Ab4/4 r/4 r/8 C5/4 r/4 r/4 B4/4 G4/4 r/4',
  },
  lead: [
    { inst: 'piano', p: '', g: 0.26, calm: 1 },
    { inst: 'piano', p: '', g: 0.12, counter: 1, pan: 0.3, calm: 1 },
  ],
  parts: {
    left: { inst: 'piano', p: '0.....2.1.....2.', g: 0.07, oct: -1, calm: 1 },
    bass: { inst: 'deepBass', p: 'r---....r---....', g: 0.2 },
    heart: { inst: 'heart', p: 'x.x.....x.x.....', g: 0.5 },
    clock: { inst: 'rim', p: '....,.......,...', g: 0.12 },
  },
  form: [
    { c: 'a', once: 1, off: ['left', 'bass', 'clock'] },
    { c: 'a', m: 'a', off: ['bass'] },
    { c: 'a', m: 'b' },
    { c: 'a', m: 'a', off: ['heart', 'clock'] },
    { c: 'a', m: 'b', off: ['left'] },
  ],
};
