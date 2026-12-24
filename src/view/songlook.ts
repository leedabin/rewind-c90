/**
 * 곡 하나의 화면과 소리 쪽: 몸에 붙는 부품, 터뜨렸을 때의 연출, 배경 음악에 얹는 한 겹.
 * 곡마다 songs/<이름>.view.ts에 둔다. 파일만 만들면 저절로 실린다.
 */
import * as THREE from 'three';
import type { Player } from '../engine/types.ts';
import type { ActiveDrop, Sim } from '../game/sim.ts';
import type { SongId } from '../songs/index.ts';
import { B, addMat } from './parts.ts';

export interface LookCtx {
  /** 데키의 몸통, 데키 전체, 다리 둘, 머리 */
  body: THREE.Group;
  g: THREE.Group;
  legs: THREE.Object3D[];
  head: THREE.Object3D;
  /** 데키와 상관없이 세계에 놓이는 것들 */
  world: THREE.Group;
  col: string;
}
export interface LookFrame {
  sim: Sim;
  p: Player;
  x: number;
  y: number;
  t: number;
  /** 끼워져 있다 */
  on: boolean;
  /** 데키가 화면에 있다 */
  shown: boolean;
  /** 지금 이 곡을 터뜨렸다 */
  drop: ActiveDrop | null;
}
/** 배경 음악의 16분음표 한 칸 */
export interface RiffCtx {
  /** 소리가 날 시각, 마디 안의 칸, 처음부터 센 칸, 한 칸의 길이, 마디의 칸 수, 한 박의 칸 수 */
  t: number;
  st: number;
  si: number;
  sec: number;
  steps: number;
  beat: number;
  /** 화음과 그 윗소리, 윗소리의 i번째 */
  c: number[];
  up: number[];
  cn(i: number): number;
  o: AudioNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  inst: any;
}
export interface SongView {
  look?(c: LookCtx): (f: LookFrame) => void;
  riff?(r: RiffCtx): void;
}

const files = import.meta.glob<SongView>('../songs/*.view.ts', { eager: true });
export const SONG_VIEWS = Object.fromEntries(Object.entries(files).map(([f, v]) => [f.replace(/^.*\/|\.view\.ts$/g, ''), v])) as Record<
  SongId,
  SongView
>;

/** 데키 모양의 비치는 그림자 */
export const ghostBody = (col: string, o: number) => {
  const b = B();
  b.box(0, 0.6, 0, 0.62, 0.5, 0.3, col, 0.07)
    .box(0, 1.08, 0, 0.6, 0.44, 0.34, col, 0.08)
    .box(-0.15, 0.14, 0, 0.18, 0.24, 0.26, col, 0.04)
    .box(0.15, 0.14, 0, 0.18, 0.24, 0.26, col, 0.04);
  return new THREE.Mesh(b.geo(), addMat(col, o));
};
