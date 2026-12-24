import type { SongScore } from '../engine/types.ts';

/**
 * 구역에 속하지 않는 곡들. menu와 end에 나오는 것이 데키의 자장가 원곡이다.
 * 첫 네 음(솔 도 레 미)이 모든 구역의 b 도막에 그 구역의 악기와 음계로 숨어 있어서,
 * 끝까지 간 사람은 엔딩에서 처음 듣는 곡을 이미 알고 있다.
 */
const LULLABY = {
  ch: [
    [48, 60, 64, 67],
    [45, 60, 64, 69],
    [41, 57, 60, 65],
    [43, 59, 62, 67],
    [48, 60, 64, 67],
    [45, 60, 64, 67],
    [43, 57, 60, 62, 65],
    [48, 60, 64, 67],
  ],
  mel: 'G4/4 C5/4 D5/4 E5/4 E5/8 D5/4 C5/4 A4/4 C5/4 D5/4 F5/4 E5/4 D5/12 G4/4 C5/4 D5/4 E5/4 G5/8 E5/4 C5/4 D5/6 C5/2 B4/4 D5/4 C5/16',
};
const menu: SongScore = {
  bpm: 72,
  room: 0.6,
  ch: { a: LULLABY.ch },
  mel: { a: LULLABY.mel },
  lead: [{ inst: 'musicbox', p: '', g: 0.14, wet: 0.5, calm: 1 }],
  parts: {
    keys: { inst: 'epiano', p: 'x-------x-------', g: 0.04, wet: 0.4, calm: 1 },
    bass: { inst: 'deepBass', p: 'r-------f-------', g: 0.16 },
  },
  form: [
    { c: 'a', off: ['bass'] },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a' },
  ],
};
const end: SongScore = {
  bpm: 76,
  room: 0.8,
  ch: { a: LULLABY.ch },
  mel: { a: LULLABY.mel },
  lead: [
    { inst: 'piano', p: '', g: 0.15, wet: 0.4 },
    { inst: 'whistle', p: '', g: 0.07, oct: 1, wet: 0.5 },
    { inst: 'musicbox', p: '', g: 0.05, lag: 2, oct: 1, wet: 0.5, pan: 0.4 },
  ],
  parts: {
    choir: { inst: 'choir', p: '-', g: 0.05, wet: 0.7 },
    keys: { inst: 'epiano', p: 'x...x...x...x...', g: 0.035, wet: 0.3, pan: -0.3 },
    bass: { inst: 'deepBass', p: 'r-------f---r---', g: 0.24 },
    kick: { inst: 'kick', p: 'x.......x.......', g: 0.35 },
    snare: { inst: 'rim', p: '....x.......x...', g: 0.14, wet: 0.4 },
    glass: { inst: 'glass', p: '0.1.2.3.4.3.2.1.', g: 0.025, wet: 0.6, pan: 0.4 },
  },
  form: [
    { c: 'a', m: 'a', off: ['choir', 'kick', 'snare', 'bass', 'glass'] },
    { c: 'a', m: 'a', off: ['kick', 'snare'] },
    { c: 'a', m: 'a' },
  ],
};
/** 중간보스: 쉴 틈 없이 몰아친다. 박자가 또렷해서 공격의 간격을 세기 좋다 */
const mini: SongScore = {
  bpm: 166,
  room: 0.25,
  ch: {
    a: [
      [40, 59, 64, 67],
      [36, 60, 64, 67],
      [38, 57, 62, 66],
      [35, 59, 63, 66],
    ],
    b: [
      [45, 57, 60, 64],
      [40, 59, 64, 67],
      [36, 60, 64, 67],
      [35, 59, 63, 66],
    ],
  },
  mel: {
    a: 'E5/2 E5/1 G5/3 E5/2 B5/3 A5/3 G5/2 G5/3 E5/3 C5/2 E5/4 r/4 F#5/2 F#5/1 A5/3 F#5/2 D6/3 C6/3 A5/2 B5/6 A5/2 F#5/4 D#5/4',
    b: 'B4/4 E5/4 F#5/4 A5/4 B5/8 G5/4 E5/4 C6/4 B5/4 G5/4 E5/4 D#5/4 F#5/4 B5/8',
  },
  lead: [
    { inst: 'hero', p: '', g: 0.1 },
    { inst: 'chip', p: '', g: 0.035, lag: 2, det: 8, pan: 0.5 },
    { inst: 'brass', p: '', g: 0.045, harm: 1, pan: -0.4 },
  ],
  parts: {
    bass: { inst: 'acid', p: 'rrorrrorrrorrfol', g: 0.22 },
    kick: { inst: 'kick', p: 'x.....x.x.....x.|x.....x.x..x..x.', g: 0.55 },
    snare: { inst: 'snare', p: '....x.......x...|....x..,....x.xx', g: 0.32 },
    hat: { inst: 'hat', p: 'x,x,x,x,x,x,x,o.', g: 0.08, pan: 0.2 },
    stab: { inst: 'brass', p: 'x..x............|......x..x......', g: 0.035, pan: -0.3 },
  },
  form: [
    { c: 'a', once: 1, off: ['stab', 'snare'], fill: 1 },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a', fill: 1 },
    { c: 'b', m: 'b' },
    { c: 'b', m: 'b', up: 2, fill: 1 },
  ],
};
/** NULL: 자장가의 첫 네 음에서 음이 하나씩 지워진 채 나온다 */
const boss: SongScore = {
  bpm: 172,
  room: 0.4,
  ch: {
    a: [
      [40, 59, 64, 67],
      [41, 57, 60, 65],
      [40, 59, 64, 67],
      [46, 58, 62, 65],
    ],
    b: [
      [40, 59, 64, 67],
      [39, 58, 63, 67],
      [38, 57, 62, 65],
      [35, 59, 63, 66],
    ],
  },
  mel: {
    a: 'E5/3 E5/3 F5/2 E5/3 B4/3 D5/2 F5/3 F5/3 A5/2 F5/4 C5/4 E5/3 E5/3 G5/2 E5/3 B4/3 D5/2 F5/4 D5/4 Bb4/8',
    b: 'B4/4 E5/4 r/4 G5/4 Bb4/4 r/4 F5/4 r/4 r/4 D5/4 r/8 B4/2 r/14',
  },
  lead: [
    { inst: 'hero', p: '', g: 0.12, wet: 0.2 },
    { inst: 'brass', p: '', g: 0.075, oct: -1 },
  ],
  parts: {
    bass: { inst: 'grind', p: 'rrrrrrrorrrrrrol', g: 0.12 },
    kick: { inst: 'kick', p: 'x.x...x.x.x...x.', g: 0.55 },
    snare: { inst: 'snare', p: '....x.......x...|....x.......xxxx', g: 0.32 },
    hat: { inst: 'hat', p: 'x.x.x.x.x.x.x.x.', g: 0.08 },
    anvil: { inst: 'anvil', p: 'x.....x.....x...', g: 0.06, pan: 0.4, wet: 0.3 },
    choir: { inst: 'choir', p: '-', g: 0.035, wet: 0.6 },
  },
  form: [
    { c: 'a', once: 1, off: ['choir'], fill: 1 },
    { c: 'a', m: 'a' },
    { c: 'a', m: 'a', fill: 1 },
    { c: 'b', m: 'b', off: ['kick', 'hat'] },
    { c: 'b', m: 'b', fill: 1 },
  ],
};
export const STORY_SONGS: Record<string, SongScore> = { menu, end, mini, boss };
