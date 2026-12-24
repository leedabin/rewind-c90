/** 장착한 곡이 데키의 몸에 보이게 하고, 타이틀곡을 터뜨렸을 때의 연출을 돌린다. 저마다의 모양은 songs/<이름>.view.ts에 있다 */
import * as THREE from 'three';
import type { Player } from '../engine/types.ts';
import type { Sim } from '../game/sim.ts';
import { SONG_IDS, songOf } from '../songs/index.ts';
import { type LookCtx, SONG_VIEWS } from './songlook.ts';

export class SongLooks {
  /** 데키 그룹과 상관없이 세계에 놓이는 것들 */
  world = new THREE.Group();
  private looks;

  constructor(body: THREE.Group, g: THREE.Group, legs: THREE.Object3D[], head: THREE.Object3D) {
    const at: Omit<LookCtx, 'col'> = { body, g, legs, head, world: this.world };
    this.looks = SONG_IDS.flatMap(k => {
      const step = SONG_VIEWS[k].look?.({ ...at, col: songOf(k).col });
      return step ? [{ k, step }] : [];
    });
  }
  static white(sim: Sim) {
    return SONG_IDS.some(k => songOf(k).whiteScarf && sim.has(k));
  }
  update(sim: Sim, p: Player, x: number, y: number, t: number, shown: boolean) {
    for (const { k, step } of this.looks) step({ sim, p, x, y, t, shown, on: sim.has(k), drop: sim.drop?.k === k ? sim.drop : null });
  }
}
