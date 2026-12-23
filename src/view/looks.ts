/** 장착한 곡이 데키의 몸에 보이게 하는 부품과, 타이틀곡을 터뜨렸을 때의 연출 */
import * as THREE from 'three';
import type { Sim } from '../engine/sim.ts';
import type { Player, SongId } from '../engine/types.ts';
import { SONGS } from '../items/songs.ts';
import { MAT, mesh } from './kit.ts';
import { B, addMat, glowSprite, grp } from './parts.ts';

const ghostBody = (col: string, o: number) => {
  const b = B();
  b.box(0, 0.6, 0, 0.62, 0.5, 0.3, col, 0.07)
    .box(0, 1.08, 0, 0.6, 0.44, 0.34, col, 0.08)
    .box(-0.15, 0.14, 0, 0.18, 0.24, 0.26, col, 0.04)
    .box(0.15, 0.14, 0, 0.18, 0.24, 0.26, col, 0.04);
  return new THREE.Mesh(b.geo(), addMat(col, o));
};

export class SongLooks {
  /** 몸에 붙는 부품: 곡마다 하나 */
  private parts: Record<SongId, THREE.Object3D>;
  private echoes: THREE.Mesh[];
  private replay: THREE.Mesh;
  private shield: THREE.Mesh;
  private dome: THREE.Mesh;
  private notes: THREE.Object3D[];
  private cones: THREE.Mesh[] = [];
  private pull: THREE.Mesh[];
  private heels: THREE.Sprite[] = [];
  /** 데키 그룹과 상관없이 세계에 놓이는 것들 */
  world = new THREE.Group();

  private legs: THREE.Object3D[];

  constructor(body: THREE.Group, g: THREE.Group, legs: THREE.Object3D[], head: THREE.Object3D) {
    this.legs = legs;
    const col = (k: SongId) => SONGS[k].col;
    // 업템포: 발뒤꿈치 모터
    const up = new THREE.Group();
    for (const l of legs) {
      const m = B();
      m.cyl(0, -0.2, -0.18, 0.1, 0.16, 'x', '#e7ab3c', 14)
        .cyl(0, -0.2, -0.18, 0.05, 0.2, 'x', '#2a1a17', 10)
        .box(0, -0.06, -0.17, 0.1, 0.14, 0.05, '#e7ab3c', 0.01);
      const s = glowSprite('#ffcf5a', 0.8, 0.8);
      s.position.set(0, -0.2, -0.26);
      const q = grp(mesh(m, MAT.metal), s);
      q.userData.heel = true;
      l.add(q);
      this.heels.push(s);
    }
    // 헤비 베이스: 어깨 스피커
    const bass = new THREE.Group();
    for (const s of [-1, 1]) {
      const m = B();
      m.box(s * 0.5, 0.95, 0, 0.3, 0.32, 0.34, '#c9502a', 0.05).box(s * 0.5, 0.95, 0.17, 0.24, 0.26, 0.02, '#2a1a17', 0.02);
      const c = B();
      c.cyl(0, 0, 0, 0.1, 0.05, 'z', '#efe0c0', 16, 0.04);
      const cone = mesh(c);
      cone.position.set(s * 0.5, 0.95, 0.2);
      this.cones.push(cone);
      bass.add(mesh(m), cone);
    }
    // 자석 발라드: 말굽자석 뿔
    const mg = B();
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      mg.box(Math.cos(a) * 0.27, 0.42 - Math.sin(a) * 0.12, 0, 0.11, 0.11, 0.13, col('magnet'), 0.02);
    }
    for (const s of [-1, 1])
      mg.box(s * 0.27, 0.53, 0, 0.11, 0.14, 0.13, col('magnet'), 0.02).box(s * 0.27, 0.65, 0, 0.12, 0.1, 0.14, '#efe6d6', 0.02);
    const magnet = mesh(mg);
    head.add(magnet);
    // 자장가: 떠다니는 음표
    const lull = new THREE.Group();
    this.notes = [0, 1, 2].map(() => {
      const n = B();
      n.ball(0, 0, 0, 0.075, 0.055, 0.05, col('lull'), 8)
        .box(0.06, 0.14, 0, 0.025, 0.28, 0.025, col('lull'), 0)
        .box(0.11, 0.25, 0, 0.1, 0.05, 0.025, col('lull'), 0);
      const m = mesh(n, MAT.glow, false);
      lull.add(m);
      return m;
    });
    // 노이즈 캔슬: 얇은 막
    this.shield = new THREE.Mesh(new THREE.SphereGeometry(1.02, 24, 16), addMat(col('cancel'), 0.16));
    this.shield.position.y = 0.68;
    g.add(lull, this.shield);
    body.add(up, bass);
    this.echoes = [0, 1].map(i => ghostBody(col('echo'), 0.34 - i * 0.14));
    this.replay = ghostBody('#8fc0ff', 0.85);
    this.replay.add(glowSprite('#5a96f0', 3.2, 0.7));
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(2.3, 32, 20), addMat('#7ff0e6', 0.2));
    this.pull = [0, 1, 2, 3].map(() => new THREE.Mesh(new THREE.RingGeometry(0.95, 1, 60), addMat(col('magnet'), 0.4)));
    this.world.add(...this.echoes, this.replay, this.dome, ...this.pull);
    this.parts = { up, bass, magnet, lull, cancel: this.shield, echo: new THREE.Group(), blank: new THREE.Group() };
  }

  /** 하얀 목도리는 색만 바뀌므로 데키가 직접 묻는다 */
  static white(sim: Sim) {
    return sim.has('blank');
  }

  update(sim: Sim, p: Player, x: number, y: number, t: number, shown: boolean) {
    const on = (k: SongId) => sim.has(k);
    for (const k of Object.keys(this.parts) as SongId[]) this.parts[k].visible = on(k);
    for (const l of this.legs) for (const c of l.children) if (c.userData.heel) c.visible = on('up');
    const run = Math.min(1, Math.abs(p.vx) / 8),
      blaze = sim.dropping('up');
    for (const s of this.heels) {
      s.scale.setScalar(0.5 + run * 0.6 + (blaze ? 1.6 : 0));
      s.material.opacity = 0.3 + run * 0.6;
    }
    const beat = Math.max(0, Math.sin(t * 11));
    this.cones.forEach(c => c.scale.setScalar(1 + beat * 0.35 + sim.flow * 0.004));
    this.notes.forEach((n, i) => {
      const a = t * 1.1 + i * 2.09;
      n.position.set(Math.cos(a) * 0.85, 1.35 + Math.sin(t * 2 + i) * 0.12, Math.sin(a) * 0.5);
    });
    // 막: 충전되면 또렷하고, 차는 동안에는 작게 자라난다
    const m = this.shield.material as THREE.MeshBasicMaterial,
      k = sim.shield ? 1 : sim.shieldT / 14;
    this.shield.scale.setScalar(sim.shield ? 1 + Math.sin(t * 3) * 0.015 : 0.4 + k * 0.4);
    m.opacity = sim.shield ? 0.2 : 0.05 + k * 0.05;
    // 잔상
    const H = sim.hist;
    this.echoes.forEach((e, i) => {
      const h = H[H.length - 1 - (i + 1) * 9];
      e.visible = shown && on('echo') && !!h && Math.hypot(h[0] - x, h[1] - y) > 0.25;
      if (h) {
        e.position.set(h[0], h[1], -0.4 - i * 0.2);
        e.rotation.y = h[4] * 1.05;
      }
    });
    // 드롭
    const d = sim.drop;
    this.replay.visible = d?.k === 'echo' && !!d.path?.length;
    if (this.replay.visible) {
      const h = d!.path![Math.min(d!.path!.length - 1, Math.floor((d!.t / d!.dur) * d!.path!.length))];
      this.replay.position.set(h[0], h[1], 0.1);
      this.replay.rotation.y = h[4] * 1.05;
    }
    this.dome.visible = d?.k === 'cancel';
    if (this.dome.visible) {
      this.dome.position.set(x, y + 0.7, 0);
      this.dome.scale.setScalar(Math.min(1, d!.t * 7) * (1 + Math.sin(t * 9) * 0.02));
    }
    this.pull.forEach((r, i) => {
      r.visible = d?.k === 'magnet';
      if (!r.visible) return;
      const u = 1 - ((t * 1.6 + i / 4) % 1);
      r.position.set(x, y + 0.6, 0.2);
      r.scale.setScalar(0.5 + u * 10.5);
      (r.material as THREE.MeshBasicMaterial).opacity = (1 - u) * 0.7;
    });
  }
}
