import type { SongScore } from '../../engine/types.ts';

/** 무향 녹음실: 피아노 한 대와 심장 소리뿐. 게임 전체에서 유일하게 잔향이 없어서, 음이 끝나면 정말로 아무것도 남지 않는다 */
export const song: SongScore = {
  bpm: 54,
  room: 0,
  ch: {
    a: [
      [36, 55, 60, 63],
      [44, 56, 60, 63],
      [41, 53, 56, 60],
      [43, 55, 59, 62],
    ],
    b: [
      [36, 55, 60, 63],
      [44, 56, 60, 63],
      [41, 56, 60, 65],
      [43, 55, 59, 62],
    ],
  },
  mel: {
    a: 'G4/6 r/10 Eb5/6 D5/2 C5/4 r/4 Ab4/6 r/2 C5/4 r/4 B4/8 r/8',
    b: 'G4/4 C5/4 D5/4 Eb5/4 Eb5/8 r/8 F5/4 Eb5/4 D5/4 C5/4 D5/8 r/8',
  },
  lead: [{ inst: 'piano', p: '', g: 0.26, calm: 1 }],
  parts: {
    left: { inst: 'piano', p: '0...............|1.......2.......', g: 0.075, oct: -1, calm: 1 },
    heart: { inst: 'heart', p: 'x.x.............|x.x.....x.x.....', g: 0.5 },
  },
  form: [
    { c: 'a', off: ['left'] },
    { c: 'a', m: 'a', off: ['heart'] },
    { c: 'b', m: 'b' },
    { c: 'a', off: ['left'] },
    { c: 'b', m: 'b', off: ['left', 'heart'] },
  ],
};
