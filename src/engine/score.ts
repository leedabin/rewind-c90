/** 악보 읽기. 소리는 내지 않으므로 Node 검사에서도 쓴다 */
import type { SongScore } from './types.ts';

const STEP: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** 'F#5' → 78 */
export const noteOf = (s: string) => {
  const m = /^([A-G])([#b]?)(\d)$/.exec(s);
  if (!m) throw new Error('모르는 음: ' + s);
  return STEP[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) + 1) * 12;
};
export interface Note {
  /** 도막 안에서의 칸 */
  at: number;
  len: number;
  n: number;
}
export function readMel(s: string): { notes: Note[]; len: number } {
  const notes: Note[] = [];
  let at = 0;
  for (const w of s.trim().split(/\s+/)) {
    const [n, l] = w.split('/'),
      len = Number(l);
    if (!(len > 0)) throw new Error('길이가 없다: ' + w);
    if (n !== 'r') notes.push({ at, len, n: noteOf(n) });
    at += len;
  }
  return { notes, len: at };
}
/** 한 바퀴의 길이(초) */
export const songSeconds = (s: SongScore) =>
  (s.form.reduce((a, f) => a + (f.once ? 0 : s.ch[f.c].length), 0) * (s.steps ?? 16) * 15) / s.bpm;
