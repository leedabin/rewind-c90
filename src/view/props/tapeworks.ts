/** 테이프로 움직이는 장치: 캡스턴, 연필 다리, 물줄기, 와이어 셔터 */
import type { Of } from '../../things/index.ts';
import type { Blink } from '../../things/laser.ts';
import * as THREE from 'three';
import { laserOn } from '../../engine/physics.ts';
import { laneOf } from '../../things/horn.ts';
import { K } from '../../engine/constants.ts';
import { crestPool } from '../crest.ts';
import type { View } from '../entity.ts';
import { MAT, mesh } from '../kit.ts';
import { B, addMat, deckReel, glowSprite, grp } from '../parts.ts';
import { mats } from '../mats.ts';

/** 캡스턴: 쇠기둥과 고무 롤러가 테이프를 물고 돌린다 */
export const hookView: View<Of<'hook'>> = ({ e, g, sim }) => {
  const plate = B();
  plate.box(0, 0, -0.42, 1.5, 0.86, 0.3, '#3a2f28', 0.12).box(0, 0, -0.24, 1.3, 0.12, 0.08, '#e7ab3c', 0.02);
  const pin = B();
  pin.cyl(0, 0, 0.1, 0.16, 1.1, 'z', '#f3ead2', 18).cyl(0, 0, 0.68, 0.21, 0.08, 'z', '#e7ab3c', 18);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * 6.283;
    pin.box(Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.2, 0.06, 0.06, 0.8, '#b98a4e', 0.01);
  }
  const roll = B();
  roll.cyl(0, 0, 0.1, 0.25, 0.7, 'z', '#1d1715', 18).cyl(0, 0, 0.47, 0.1, 0.06, 'z', '#cbb68f', 12);
  const P = mesh(pin, MAT.metal),
    Q = mesh(roll);
  Q.position.set(0.44, 0, 0);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.6, 40), addMat('#ffcf5a', 0)),
    glow = glowSprite('#ffb23c', 2.2, 0.25);
  ring.position.z = 0.75;
  glow.position.z = 0.5;
  g.add(mesh(plate), P, Q, ring, glow);
  g.scale.setScalar(1.3);
  if (e.per) {
    // 천장 크레인을 타고 오가는 캡스턴
    const top = (e.room.y + e.room.H - 3 - e.y - 0.5) / 1.3,
      t1 = B();
    t1.box(0, top / 2 + 0.2, -0.45, 0.14, top - 0.4, 0.14, '#8d8073', 0.02).box(0, top - 0.15, -0.45, 1.6, 0.3, 0.8, '#e2622b', 0.06);
    g.add(mesh(t1));
  }
  return (t, dt) => {
    g.position.set(e.x + 0.5, e.y + 0.5, 0);
    const p = sim.p,
      on = p.hook === e,
      d = Math.hypot(e.x + 0.5 - p.x, e.y + 0.5 - p.y - 0.95),
      near = !on && !!sim.abil.wire && !p.ground && d < K.hookR && e.y + 0.8 > p.y + 0.95;
    P.rotation.z -= dt * (on ? 9 : 1.6);
    Q.rotation.z += dt * (on ? 6 : 1.1);
    const m = ring.material as THREE.MeshBasicMaterial;
    m.opacity += ((near ? 0.95 : 0) - m.opacity) * Math.min(1, dt * 14);
    ring.scale.setScalar(near ? 1 + Math.sin(t * 14) * 0.08 : 1.7 - m.opacity * 0.7);
    glow.material.opacity = on ? 0.75 : near ? 0.6 : sim.abil.wire ? 0.3 : 0.12;
  };
};

/** 늘어진 테이프 다리와, 양 끝 릴에 꽂힌 연필 */
export const strapView: View<Of<'strap'>> = ({ e, g }) => {
  const N = 28,
    geo = new THREE.BufferGeometry(),
    pos = new Float32Array((N + 1) * 6),
    ix: number[] = [];
  for (let i = 0; i < N; i++) {
    const a = i * 2;
    ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(ix);
  const mat = new THREE.MeshStandardMaterial({
      color: '#7a3c1c',
      roughness: 0.2,
      metalness: 0.4,
      side: THREE.DoubleSide,
      emissive: '#ff8a2c',
      emissiveIntensity: 0.05,
    }),
    tape = new THREE.Mesh(geo, mat);
  tape.frustumCulled = false;
  tape.receiveShadow = true;
  g.add(tape);
  const wheels: THREE.Object3D[] = [];
  for (const [has, cx, s] of [
    [e.l, -1.1, 1],
    [e.r, e.w + 1.1, -1],
  ] as const) {
    const post = B();
    post.box(cx, 0.35, -0.5, 0.36, 0.7, 0.4, '#5a4632', 0.05).box(cx, 0.06, -0.3, 1.1, 0.14, 1.4, '#3a2f28', 0.04);
    g.add(mesh(post));
    const reel = deckReel(0.62, '#efe0c0', '#5b2d1c');
    const w = grp(reel);
    if (has) {
      // 연필: 육각 몸통, 깎은 나무, 지우개
      const pc = B();
      pc.cyl(0.12, 0, 0.62, 0.085, 1.15, 'z', '#f2b632', 6)
        .cyl(0.12, 0, 1.23, 0.09, 0.12, 'z', '#d8d2c4', 8)
        .cyl(0.12, 0, 1.33, 0.085, 0.12, 'z', '#e87f7a', 8);
      const pm = mesh(pc);
      pm.rotation.x = -0.5;
      w.add(pm);
    }
    w.position.set(cx, 0.85, 0.1);
    w.userData.s = s;
    wheels.push(w);
    g.add(w);
  }
  let spin = 0,
    k = 0;
  return (t, dt) => {
    g.position.set(e.x, e.y0, 0);
    const turn = (e.turn ?? 0) * 6.283;
    spin += (turn - spin) * Math.min(1, dt * 9);
    k += (e.k - k) * Math.min(1, dt * 12);
    const drift = e.hold <= 0 && e.k > 0 ? Math.sin(t * 22) * 0.02 : 0;
    wheels.forEach(w => (w.rotation.z = -spin * w.userData.s + k * 0 + drift));
    const deep = (1 - k) * (e.deep ?? 3);
    for (let i = 0; i <= N; i++) {
      const u = i / N,
        y = -0.02 - deep * 4 * u * (1 - u) + Math.sin(t * 3 + u * 9) * 0.03 * (1 - k);
      pos.set([u * e.w, y, -0.62, u * e.w, y, 0.72], i * 6);
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
    // 풀리기 시작하면 깜빡인다
    mat.emissiveIntensity = k > 0.9 ? 0.28 : k > 0.12 && k < 0.45 ? 0.15 + Math.abs(Math.sin(t * 9)) * 0.45 : 0.06 + k * 0.15;
  };
};

/** 물줄기 */
export const dripView: View<Of<'drip'>> = ({ e, g, sim }) => {
  const pipe = B();
  pipe.cyl(0.5, e.h + 0.12, 0, 0.42, 0.5, 'y', '#8a6a3c', 14).cyl(0.5, e.h - 0.14, 0, 0.5, 0.14, 'y', '#b98a4e', 14);
  g.add(mesh(pipe, MAT.metal));
  const fall = [-0.12, 0.2].map((z, i) => {
    const geo = new THREE.PlaneGeometry(0.62 - i * 0.18, e.h - 0.2),
      uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) * (e.h / 5));
    const m = new THREE.Mesh(geo, mats.fall);
    m.position.set(0.5, (e.h - 0.2) / 2, z);
    return m;
  });
  const foam = glowSprite('#bfeee0', 1.7, 0.5);
  foam.position.set(0.5, 0.15, 0.5);
  g.add(...fall, foam);
  let k = 0;
  return (t, dt) => {
    g.position.set(e.x, e.y, 0);
    const on = !e.on || laserOn(e as Blink, sim.t);
    k += ((on ? 1 : 0) - k) * Math.min(1, dt * 16);
    fall.forEach(m => {
      m.scale.x = 0.08 + k * 0.92 + Math.sin(t * 21) * 0.04 * k;
      m.visible = k > 0.03 || !on;
    });
    foam.material.opacity = 0.5 * k;
    foam.scale.setScalar(1.5 + Math.sin(t * 17) * 0.2);
  };
};

/** 와이어 셔터: 접이식 철판에 테이프를 걸 손잡이가 달려 있다. 감아올리면 말려 올라간 채로 남는다 */
export const shutterView: View<Of<'gate'>> = ({ e, g, sim }) => {
  const flat = e.w > e.h,
    L = flat ? e.w : e.h,
    n = Math.round(L / 0.5),
    b = B();
  for (let i = 0; i < n; i++) {
    const q = (i + 0.5) * (L / n),
      c = i % 4 === 0 ? '#e7ab3c' : i % 2 ? '#8d8273' : '#a59a88';
    if (flat) b.box(q, 0.5, 0, L / n - 0.03, 0.5, 2.6, c, 0.05);
    else b.box(0.5, q, 0, 0.5, L / n - 0.03, 2.6, c, 0.05);
  }
  const door = mesh(b, MAT.metal),
    cap = B();
  cap
    .cyl(0, 0, 0, 0.3, 0.5, 'z', '#2a1a17', 18)
    .ring(0, 0, 0.3, 0.34, 0.07, 'z', '#ffcf5a', 22, 8)
    .cyl(0, 0, 0.3, 0.1, 0.2, 'z', '#fff4da', 12);
  const knob = mesh(cap),
    glow = glowSprite('#ffb23c', 2.4, 0.5);
  knob.position.set(e.w / 2, e.h / 2, 1.5);
  glow.position.set(e.w / 2, e.h / 2, 1.8);
  g.add(door, knob, glow);
  let k = sim.gateOpen(e) ? 1 : 0;
  return (t, dt) => {
    g.position.set(e.x, e.y, 0);
    k += ((sim.gateOpen(e) ? 1 : 0) - k) * Math.min(1, dt * 5);
    if (flat) door.scale.x = 1 - k * 0.94;
    else {
      door.scale.y = 1 - k * 0.94;
      door.position.y = k * e.h * 0.94;
    }
    knob.rotation.z = k * 14 + Math.sin(t * 2) * 0.1;
    knob.visible = k < 0.6;
    glow.material.opacity = (1 - k) * (sim.abil.wire ? 0.55 + Math.sin(t * 5) * 0.2 : 0.2);
  };
};

/** 확성기와, 거기서 흘러나오는 소리의 마루. 흐를 때는 비치는 파형이고, 멈추면 윗면이 가지런한 덩어리가 된다 */
export const hornView: View<Of<'horn'>> = ({ e, g, sim, P }) => {
  const { ux, uy, cw } = laneOf(e),
    body = B();
  body
    .box(-0.35, 0, -0.2, 0.7, 1.1, 1.1, '#2c2f3a', 0.12)
    .cyl(0.1, 0, -0.2, 0.42, 0.3, 'x', '#454a5a', 26, 0.52)
    .cyl(0.42, 0, -0.2, 0.56, 0.4, 'x', '#aab2c8', 30, 0.74)
    .cyl(0.63, 0, -0.2, 0.7, 0.03, 'x', '#14161e', 30)
    .ball(0.58, 0, -0.2, 0.16, 0.24, 0.24, '#e8eefc', 16);
  const box = grp(mesh(body)),
    lamp = glowSprite(P.acc, 2.4, 0.4);
  box.rotation.z = Math.atan2(uy, ux);
  // 옆으로 부는 것은 벽에서 뻗은 팔에 달리고, 위로 부는 것은 바닥에 선다
  const cy = Math.abs(ux) > Math.abs(uy) ? -0.3 : 0.55;
  box.position.set(-ux * 0.6, cy, 0);
  lamp.position.set(ux * 0.2, cy + uy * 0.7, 0.4);
  if (cy < 0) {
    const arm = B();
    arm.box(-ux * 1.1, cy, -2.4, 0.3, 0.3, 4.2, '#2c2f3a', 0.04);
    g.add(mesh(arm));
  }
  g.add(box, lamp);
  const draw = crestPool(g, e.cr.length, cw, P.acc);
  return t => {
    g.position.set(e.x, e.y, 0);
    const still = sim.still > 0;
    lamp.material.opacity = still ? 0.9 : 0.3 + Math.max(0, Math.sin(t * 9)) * 0.35;
    box.scale.setScalar(still ? 1 : 1 + Math.max(0, Math.sin(t * 18)) * 0.05);
    draw(e.cr, still, t, e.x, e.y);
  };
};

/** 쉬지 않고 도는 문. 곁에서 멈추면 날이 걸려 뒤로 접힌다 */
export const whirlView: View<Of<'gate'>> = ({ e, g, sim }) => {
  const flat = e.w > e.h,
    L = flat ? e.w : e.h,
    axle = B(),
    ends = B(),
    n = 7;
  axle.cyl(0, L / 2, 0, 0.09, L, 'y', '#6d7690', 12);
  for (let i = 0; i < n; i++) {
    const y = (i + 0.5) * (L / n),
      a = (i / n) * Math.PI;
    for (const s of [1, -1]) {
      const c = Math.cos(a) * s,
        d = Math.sin(a) * s;
      for (let k = 1; k <= 5; k++) axle.box(c * k * 0.22, y, d * k * 0.22, 0.2, 0.09, 0.2, k > 3 ? '#9fd0ff' : '#cfd8e8', 0.02);
    }
  }
  for (const y of [0.1, L - 0.1]) ends.box(0, y, 0, 1, 0.2, 2.7, '#2c3248', 0.05).cyl(0, y, 0, 0.3, 0.3, 'y', '#c3cfee', 20);
  const rotor = grp(mesh(axle, MAT.metal)),
    blur = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, L - 0.3, 28, 1, true), addMat('#9fd0ff', 0.16)),
    all = grp(mesh(ends), rotor, blur);
  blur.position.y = L / 2;
  if (flat) all.rotation.z = -Math.PI / 2;
  g.add(all);
  let k = sim.gateOpen(e) ? 1 : 0;
  return (t, dt) => {
    g.position.set(e.x + (flat ? 0 : e.w / 2), e.y + (flat ? e.h / 2 : 0), 0);
    const open = sim.gateOpen(e);
    k += ((open ? 1 : 0) - k) * Math.min(1, dt * 7);
    rotor.rotation.y = open ? 0.35 : t * 26;
    rotor.position.z = -1.5 * k;
    rotor.scale.set(1 - k * 0.55, 1, 1 - k * 0.55);
    blur.visible = !open && sim.still <= 0;
    (blur.material as THREE.MeshBasicMaterial).opacity = 0.13 + Math.sin(t * 9) * 0.04;
  };
};

/** 덱의 색. A는 주황, B는 청록이고, 모양으로도 갈린다: A는 가로줄, B는 점 */
const DECK = ['#ff8a3c', '#3fe0cf'] as const;
/** 더블 데크의 발판. 도는 쪽은 단단하고, 쉬는 쪽은 테두리만 남는다 */
export const duoView: View<Of<'duo'>> = ({ e, g }) => {
  const col = DECK[e.k],
    b = B(),
    lit = B(),
    line = B();
  b.box(0, 0, 0, e.w, 0.44, 2, '#efe6d2', 0.08).box(0, -0.02, 1.0, e.w - 0.3, 0.26, 0.06, '#2a1f24', 0.03);
  lit.box(0, 0.2, 0, e.w - 0.1, 0.08, 1.7, col, 0.02);
  if (e.k) for (let i = 0; i < 5; i++) lit.ball(((i - 2) * (e.w - 0.9)) / 5, -0.02, 1.04, 0.07, 0.07, 0.04, col, 10);
  else for (const y of [-0.08, 0.04]) lit.box(0, y, 1.04, e.w - 0.7, 0.05, 0.03, col, 0);
  for (const y of [-0.22, 0.22]) line.box(0, y, 1, e.w, 0.05, 0.05, col, 0);
  for (const x of [-e.w / 2, e.w / 2]) line.box(x, 0, 1, 0.05, 0.48, 0.05, col, 0);
  for (let x = -e.w / 2 + 0.5; x < e.w / 2; x += 0.5) line.box(x, 0.22, 0, 0.04, 0.04, 2, col, 0);
  const body = grp(mesh(b), mesh(lit, MAT.glow, false)),
    ghost = new THREE.Mesh(line.geo(), addMat(col, 0.4));
  // 두 릴은 자기 덱이 돌 때만 돈다
  const reels = [-1, 1].map(s => {
    const m = deckReel(0.17, '#efe0c0', col);
    m.position.set(s * (e.w / 2 - 0.32), -0.02, 1.06);
    body.add(m);
    return m;
  });
  g.add(body, ghost);
  let k = e.on ? 1 : 0;
  return (t, dt) => {
    g.position.set(e.x + e.w / 2, e.y + e.h / 2 + 0.03, 0);
    k += ((e.on ? 1 : 0) - k) * Math.min(1, dt * 22);
    body.visible = k > 0.08;
    body.scale.set(1, Math.max(0.05, k), 0.5 + k * 0.5);
    ghost.visible = k < 0.9;
    (ghost.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - k) * (0.8 + Math.sin(t * 3 + e.x) * 0.2);
    if (e.on) for (const m of reels) m.rotation.z = -t * 5;
  };
};

/** 덱이 둘인 문. 한쪽 릴만 돌고 있다. 앞에서 두 번 뛰면 나머지도 돌며 말려 올라간다 */
export const dubView: View<Of<'gate'>> = ({ e, g, sim }) => {
  const flat = e.w > e.h,
    L = flat ? e.w : e.h,
    b = B(),
    glow = B();
  for (const s of [0, 1]) {
    const y = L * (0.25 + s * 0.5);
    b.box(0, y, 0, 0.7, L / 2 - 0.08, 2.5, '#e9dfe6', 0.1).box(0, y, 1.24, 0.5, L / 2 - 0.4, 0.08, '#2a1a26', 0.08);
    glow.box(0, y + L / 4 - 0.14, 1.27, 0.4, 0.07, 0.04, '#ff8adf', 0);
  }
  const door = grp(mesh(b), mesh(glow, MAT.glow, false)),
    reels = [0, 1].map(s => {
      const m = deckReel(0.26, '#fff4da', '#8c2f6a'),
        q = glowSprite('#ff8adf', 1.7, 0.5);
      m.position.set(0, L * (0.25 + s * 0.5), 1.34);
      m.scale.setScalar(1.2);
      q.position.set(0, L * (0.25 + s * 0.5), 1.5);
      door.add(m, q);
      return { m, q };
    }),
    all = grp(door);
  if (flat) all.rotation.z = -Math.PI / 2;
  g.add(all);
  let k = sim.gateOpen(e) ? 1 : 0;
  return (t, dt) => {
    g.position.set(e.x + (flat ? 0 : e.w / 2), e.y + (flat ? e.h / 2 : 0), 0);
    const open = sim.gateOpen(e);
    k += ((open ? 1 : 0) - k) * Math.min(1, dt * 4);
    door.visible = k < 0.96;
    door.scale.y = Math.max(0.02, 1 - k);
    door.position.y = L * k;
    reels.forEach(({ m, q }, i) => {
      const on = i === 1 || open;
      if (on) m.rotation.z = -t * (open ? 16 : 4);
      q.material.opacity = on ? 0.6 : sim.abil.dbl ? 0.2 + Math.sin(t * 6) * 0.2 : 0;
    });
  };
};
