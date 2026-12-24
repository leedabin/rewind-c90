/** 곡 목록. 새 곡은 <이름>.ts와 <이름>.view.ts, 그리고 이 목록의 한 줄로 끝난다. 순서는 믹스테이프 화면의 순서다 */
import { bass } from './bass.ts';
import { blank } from './blank.ts';
import { cancel } from './cancel.ts';
import { echo } from './echo.ts';
import { lull } from './lull.ts';
import { magnet } from './magnet.ts';
import type { SongDef } from './song.ts';
import { up } from './up.ts';

export const SONGS = { up, bass, magnet, cancel, echo, lull, blank };
export type SongId = keyof typeof SONGS;
export const SONG_IDS = Object.keys(SONGS) as SongId[];
export const songOf = (k: SongId): SongDef => SONGS[k];
