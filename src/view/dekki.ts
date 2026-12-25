/** 데키의 몸과 움직임 */
import * as THREE from 'three';
import { SONGS } from '../songs/index.ts';
import { G } from './glyph.ts';
import { PARCELS } from '../story/parcels.ts';
import { SongLooks } from './looks.ts';
import { Builder, MAT, canvas, mesh, tex } from './kit.ts';
import { B, addMat, deckReel, glowSprite, grp, holoTex } from './parts.ts';

export class Dekki {
  [k: string]: any;
  constructor(scene) {
    const cream = '#f0e2c2',
      teal = '#1f9f97',
      coral = '#f0603a',
      must = '#e9ac38',
      dark = '#2a1a17';
    this.g = new THREE.Group();
    this.body = new THREE.Group();
    this.g.add(this.body);
    scene.add(this.g);
    const t = B();
    t.box(0, 0.6, 0, 0.66, 0.5, 0.38, cream, 0.07)
      .box(0, 0.6, 0.19, 0.54, 0.34, 0.04, dark, 0.03)
      .box(0, 0.4, 0.2, 0.56, 0.07, 0.05, coral, 0.02)
      .box(0, 0.335, 0.19, 0.56, 0.05, 0.04, must, 0.02);
    for (let i = 0; i < 4; i++) t.box(-0.2 + i * 0.13, 0.87, 0.06, 0.1, 0.05, 0.14, i === 1 ? coral : '#cbb68f', 0.015);
    t.box(0, 0.32, 0, 0.4, 0.12, 0.3, dark, 0.03);
    this.torso = mesh(t);
    this.reels = [-1, 1].map(s => {
      const m = deckReel(0.115, '#fff4da', '#8c3a2b');
      m.position.set(s * 0.13, 0.61, 0.225);
      return m;
    });
    const h = B();
    h.box(0, 0, 0, 0.62, 0.46, 0.44, cream, 0.09)
      .box(0, 0.01, 0.21, 0.52, 0.36, 0.05, dark, 0.05)
      .box(0, 0, -0.24, 0.42, 0.32, 0.1, '#cbb68f', 0.05);
    for (const s of [-1, 1]) h.cyl(s * 0.35, 0, 0, 0.17, 0.1, 'x', coral, 18).cyl(s * 0.41, 0, 0, 0.1, 0.06, 'x', dark, 14);
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * Math.PI;
      h.box(Math.cos(a) * 0.37, 0.1 + Math.sin(a) * 0.24, 0, 0.1, 0.07, 0.1, teal, 0.02);
    }
    h.cyl(0.16, 0.38, -0.08, 0.018, 0.3, 'y', '#8d8073', 6).ball(0.16, 0.55, -0.08, 0.05, 0.05, 0.05, coral, 8);
    this.head = new THREE.Group();
    this.head.position.y = 1.08;
    this.head.add(mesh(h));
    this.fc = document.createElement('canvas');
    this.fc.width = 52;
    this.fc.height = 36;
    this.ft = tex(this.fc, { near: 1 });
    const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.31), new THREE.MeshBasicMaterial({ map: this.ft }));
    fm.position.set(0, 0.01, 0.238);
    this.head.add(fm);
    this.expr = '';
    this.arms = [-1, 1].map(s => {
      const b = B();
      b.cyl(0, -0.09, 0, 0.045, 0.18, 'y', '#8d8073', 8)
        .ball(0, -0.23, 0.02, 0.125, 0.125, 0.13, teal, 12)
        .box(0, -0.16, 0, 0.17, 0.06, 0.17, must, 0.02);
      const m = grp(mesh(b));
      m.position.set(s * 0.39, 0.74, 0);
      return m;
    });
    this.legs = [-1, 1].map(s => {
      const b = B();
      b.cyl(0, -0.1, 0, 0.05, 0.2, 'y', '#8d8073', 8)
        .box(0, -0.24, 0.05, 0.2, 0.14, 0.33, must, 0.05)
        .box(0, -0.295, 0.05, 0.21, 0.04, 0.35, dark, 0.01);
      const m = grp(mesh(b));
      m.position.set(s * 0.15, 0.315, 0);
      return m;
    });
    this.body.add(this.torso, ...this.reels, this.head, ...this.arms, ...this.legs);
    // 목에 감은 테이프 목도리. 스핀할 때는 두 가닥이 풀려 몸 둘레를 휘감는다
    const nk = B();
    nk.ring(0, 0, 0, 0.345, 0.068, 'y', '#7a3a1c', 22, 8)
      .ring(0, 0.045, 0, 0.33, 0.03, 'y', '#a85628', 22, 6)
      .box(-0.2, -0.03, 0.27, 0.15, 0.17, 0.1, '#8c4522', 0.03);
    const nm = mesh(nk, MAT.metal);
    nm.position.y = 0.865;
    nm.scale.z = 0.86;
    this.body.add(nm);
    this.M = 40;
    this.blades = [0, 1].map(() => {
      const g2 = new THREE.BufferGeometry(),
        pos = new Float32Array(this.M * 6),
        col = new Float32Array(this.M * 6),
        c = new THREE.Color(),
        ix = [];
      for (let i = 0; i < this.M; i++) {
        c.set(i > this.M - 5 ? '#ff9a3c' : i % 9 < 2 ? '#c56a34' : '#7a3a1c');
        col.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
        if (i) {
          const a = (i - 1) * 2;
          ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      g2.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g2.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g2.setIndex(ix);
      const m = new THREE.Mesh(
        g2,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          side: THREE.DoubleSide,
          roughness: 0.22,
          metalness: 0.35,
          emissive: '#5a2408',
          emissiveIntensity: 0.7,
        }),
      );
      m.frustumCulled = false;
      m.castShadow = true;
      m.visible = false;
      this.g.add(m);
      return m;
    });
    const sm = B();
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * 6.283,
        b2 = ((i + 1) / 48) * 6.283,
        f = (i % 24) / 24,
        P = (q, r, y) => [Math.cos(q) * r, y, Math.sin(q) * r],
        c = f < 0.5 ? '#ff8a3c' : f < 0.75 ? '#8c4522' : '#ffd98a';
      sm.quad(P(a, 1.24, 0.62), P(b2, 1.24, 0.62), P(b2, 1.2, 0.8), P(a, 1.2, 0.8), c);
    }
    this.spin = new THREE.Mesh(
      sm.geo(),
      new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    this.g.add(this.spin);
    // 자기 테이프 꼬리
    this.N = 18;
    this.tp = [...Array(this.N)].map(() => ({ x: 0, y: 0, px: 0, py: 0 }));
    this.tg = new THREE.BufferGeometry();
    this.ta = new Float32Array(this.N * 2 * 3);
    this.tg.setAttribute('position', new THREE.BufferAttribute(this.ta, 3));
    const ix = [];
    for (let i = 0; i < this.N - 1; i++) {
      const a = i * 2;
      ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    this.tg.setIndex(ix);
    this.tail = new THREE.Mesh(
      this.tg,
      new THREE.MeshStandardMaterial({ color: '#6b3018', roughness: 0.25, metalness: 0.4, side: THREE.DoubleSide, emissive: '#3a1408' }),
    );
    this.tail.frustumCulled = false;
    scene.add(this.tail);
    this.holo = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.94),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthTest: false }),
    );
    this.holo.position.set(0, 2.35, 0.4);
    this.holo.renderOrder = 9;
    this.holoC = {};
    this.g.add(this.holo);
    // 말풍선: 말 대신 기분 하나
    this.bub = new THREE.Mesh(
      new THREE.PlaneGeometry(0.82, 0.82),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthTest: false }),
    );
    this.bub.position.set(0.62, 2.0, 0.5);
    this.bub.renderOrder = 9;
    this.bubC = {};
    this.bubT = 0;
    this.g.add(this.bub);
    // 소포를 부칠 때마다 가슴과 머리에 붙는 스티커
    const spots = [
      [-0.24, 0.815, 0.2],
      [0.24, 0.815, 0.2],
      [-0.24, 0.455, 0.225],
      [0.24, 0.455, 0.225],
      [-0.1, 0.815, 0.2],
      [0.1, 0.815, 0.2],
    ];
    this.stick = PARCELS.map((q, i) => {
      const b = B(),
        onHead = i >= 6,
        [x, y, z] = onHead
          ? [
              [-0.25, 0.19, 0.225],
              [0.25, 0.19, 0.225],
              [-0.25, -0.18, 0.225],
              [0.25, -0.18, 0.225],
              [-0.25, 0, 0.225],
              [0.25, 0, 0.225],
              [0, 0.2, 0.225],
              [0, -0.2, 0.225],
            ][i - 6]
          : spots[i];
      b.cyl(x, y, z, 0.052, 0.012, 'z', '#fff4da', 14).cyl(x, y, z + 0.006, 0.04, 0.012, 'z', q.col, i % 2 ? 5 : 14);
      const m = mesh(b, MAT.lit, false);
      m.visible = false;
      (onHead ? this.head : this.body).add(m);
      return m;
    });
    this.idleT = 0;
    this.looks = new SongLooks(this.body, this.g, this.legs, this.head);
    scene.add(this.looks.world);
    this.cBrown = new THREE.Color('#6b3018');
    this.cWhite = new THREE.Color('#f4efe4');
    this.lamp = new THREE.PointLight('#ffd9a8', 14, 9, 1.8);
    scene.add(this.lamp);
    this.yaw = 1;
    this.ph = 0;
    this.sq = 0;
    this.blink = 0;
    this.rt = 0;
  }
  /** 머리 위에 기분을 띄운다 */
  say(c: string, sec = 2) {
    this.bubC[c] ??= tex(
      canvas(96, 96, g => {
        g.fillStyle = '#fff4da';
        g.strokeStyle = '#2a1a17';
        g.lineWidth = 5;
        g.beginPath();
        g.roundRect(8, 6, 80, 66, 24);
        g.moveTo(24, 70);
        g.lineTo(18, 90);
        g.lineTo(42, 71);
        g.fill();
        g.stroke();
        g.fillStyle = { '♥': '#e2433a', '!': '#e2622b', '★': '#e7a01c', z: '#5d6fa8' }[c] ?? '#1f9f97';
        g.font = '700 46px Galmuri11, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(c, 48, 41);
      }),
    );
    this.bub.material.map = this.bubC[c];
    this.bub.material.needsUpdate = true;
    this.bubT = sec;
  }
  face(e) {
    if (this.expr === e) return;
    this.expr = e;
    const g = this.fc.getContext('2d'),
      c = { hurt: '#ff5a3c', rew: '#ffb23c', dash: '#7fe6ff', dead: '#ff5a3c' }[e] || '#7dffbe';
    g.fillStyle = e === 'rew' ? '#1c0e02' : '#06140e';
    g.fillRect(0, 0, 52, 36);
    g.fillStyle = c;
    const R = (x, y, w, h) => g.fillRect(x, y, w, h),
      tri = (x, d) => {
        for (let i = 0; i < 9; i++) R(d > 0 ? x + i : x + 8 - i, 9 + i, 1.6, 18 - i * 2);
      };
    if (e === 'rew') {
      tri(12, -1);
      tri(27, -1);
    } else if (e === 'dash') {
      tri(14, 1);
      tri(28, 1);
    } else if (e === 'hurt') {
      for (const x of [11, 33])
        for (let i = 0; i < 4; i++) {
          R(x + i * 2, 9 + i * 2, 3, 3);
          R(x + 6 - i * 2, 9 + i * 2, 3, 3);
        }
      R(20, 25, 12, 3);
    } else if (e === 'dead') {
      R(8, 17, 36, 2);
    } else if (e === 'blink') {
      R(12, 15, 8, 3);
      R(33, 15, 8, 3);
      R(22, 25, 9, 2);
    } else if (e === 'happy') {
      for (const x of [11, 32]) {
        R(x, 14, 3, 5);
        R(x + 2, 11, 6, 3);
        R(x + 7, 14, 3, 5);
      }
      R(20, 22, 12, 2);
      R(22, 24, 8, 3);
    } else if (e === 'air') {
      R(12, 8, 8, 13);
      R(33, 8, 8, 13);
      R(24, 25, 5, 5);
    } else {
      R(12, 9, 8, 11);
      R(33, 9, 8, 11);
      g.fillStyle = '#eafff4';
      R(13, 10, 3, 3);
      R(34, 10, 3, 3);
      g.fillStyle = c;
      R(21, 25, 10, 2);
      R(19, 23, 2, 2);
      R(31, 23, 2, 2);
    }
    g.fillStyle = 'rgba(0,0,0,.3)';
    for (let y = 1; y < 36; y += 3) R(0, y, 52, 1);
    this.ft.needsUpdate = true;
  }
  update(p, x, y, dt, t, sim) {
    {
      const h = this.holo,
        k = sim.hint;
      if (k) {
        const q = k + G.pad;
        this.holoC[q] ??= holoTex(k);
        h.material.map !== this.holoC[q] && ((h.material.map = this.holoC[q]), (h.material.needsUpdate = true));
      }
      h.material.opacity += ((k ? 0.92 : 0) - h.material.opacity) * Math.min(1, dt * 5);
      h.visible = h.material.opacity > 0.02;
      h.rotation.z = -this.g.rotation.z;
      // 짧게 누르는 버튼은 톡톡 눌리는 것처럼 보인다
      h.scale.setScalar(k === 'tap' && t % 1.1 < 0.12 ? 0.8 : 1);
      h.position.y = 2.35 + Math.sin(t * 3) * 0.05;
    }
    const g = this.g,
      st = p.state,
      run = Math.abs(p.vx) / 8,
      want = p.face * 1.05;
    g.position.set(x, y, 0);
    this.yaw += (want - this.yaw) * Math.min(1, dt * 16);
    const air = !p.ground,
      rew = st === 'rew',
      spin = p.spinT > 0,
      dash = p.dashT > 0 || p.inNoise;
    if (this.wasAir && !air) this.sq = 1;
    this.wasAir = air;
    this.sq = Math.max(0, this.sq - dt * 6);
    this.ph += dt * (3 + run * 15) * (p.ground ? 1 : 0.5);
    const s = Math.sin(this.ph),
      sw = p.ground ? Math.min(1, run) : 0.3,
      vy = Math.max(-1, Math.min(1, p.vy / 18));
    const sy = 1 - this.sq * 0.22 + (air ? Math.abs(vy) * 0.1 : 0) - (dash ? 0.18 : 0),
      sx = 2 - sy;
    this.body.scale.set(sx, sy, dash ? 1.35 : sx);
    const sk = spin ? 1 - p.spinT / 0.36 : 0;
    this.body.rotation.y = this.yaw + (spin ? Math.sin(sk * Math.PI) * -0.55 * p.face : 0);
    this.body.rotation.z = 0;
    const hk = p.hook,
      hdx = hk ? x - hk.x - 0.5 : 0,
      hdy = hk ? hk.y + 0.5 - y - 0.95 : 1,
      hang = hk ? Math.atan2(hdx, hdy) : 0;
    g.rotation.z = hk ? hang : dash ? -p.dashDir * 0.35 : -p.vx * 0.012 - (st === 'dying' ? p.face * 0.9 : 0);
    // 매달리면 목을 축으로 몸이 기운다
    if (hk) g.position.set(x + Math.sin(hang) * 0.95, y + 0.95 - Math.cos(hang) * 0.95, 0);
    // 가만두면 혼자 논다: 두리번거리고, 콧노래를 부르고, 존다
    const still = p.ground && Math.abs(p.vx) < 0.3 && !spin && !dash && !rew && st === 'play' && !(p.sit > 0);
    this.idleT = still ? this.idleT + dt : 0;
    const it = this.idleT,
      sit = Math.min(1, Math.max(0, ((p.sit ?? 0) - 0.75) * 4));
    this.sitK = (this.sitK ?? 0) + (sit - (this.sitK ?? 0)) * Math.min(1, dt * 10);
    if (it > 6 && it - dt <= 6) this.say('♪', 2.6);
    if (it > 16 && it % 5 < dt) this.say('z', 2.4);
    this.bubT -= dt;
    this.bub.material.opacity += ((this.bubT > 0 ? 1 : 0) - this.bub.material.opacity) * Math.min(1, dt * 12);
    this.bub.visible = this.bub.material.opacity > 0.03;
    this.bub.rotation.z = -g.rotation.z;
    this.bub.scale.setScalar(0.7 + 0.3 * this.bub.material.opacity + Math.sin(t * 5) * 0.02);
    this.bub.position.set(0.62 * p.face, 2 + Math.sin(t * 3) * 0.04 - this.sitK * 0.2, 0.5);
    this.stick.forEach((m, i) => (m.visible = !!sim.save.sent[i]));
    this.body.position.y = -0.24 * this.sitK;
    this.legs.forEach((l, i) => {
      l.rotation.x = air ? (i ? -0.7 : 0.5) * (vy > 0 ? 1 : 0.5) : (i ? s : -s) * 1.05 * sw;
      l.position.y = 0.315 + (p.ground ? Math.max(0, (i ? -1 : 1) * Math.cos(this.ph)) * 0.09 * sw : 0.05);
    });
    this.arms.forEach((a, i) => {
      const d = i ? 1 : -1;
      if (hk) a.rotation.set(-2.7, 0, d * 0.25);
      else if (spin) {
        a.rotation.set(-0.5, 0, d * 0.75);
      } else {
        a.rotation.set(
          air ? -vy * 1.6 - 0.3 : (i ? -s : s) * 1.1 * sw,
          0,
          d * (0.16 + (air ? 0.7 : 0) + (rew ? 1 : 0) + Math.sin(t * 2.4) * 0.04),
        );
      }
    });
    this.head.position.y = 1.08 + (p.ground ? Math.abs(Math.cos(this.ph)) * 0.045 * sw : 0) + Math.sin(t * 2.4) * 0.012;
    this.head.rotation.x = -vy * 0.22;
    this.head.rotation.y = -0.18 * p.face + (spin ? Math.sin(sk * Math.PI) * 0.5 * p.face : 0);
    this.head.rotation.z = 0;
    if (it > 2.5 && it < 6) this.head.rotation.y += Math.sin((it - 2.5) * 1.8) * 0.75;
    else if (it >= 6 && it < 16) this.head.rotation.z = Math.sin(t * 5) * 0.14;
    else if (it >= 16) this.head.rotation.x += 0.28 + Math.sin(t * 1.4) * 0.07;
    if (this.sitK > 0.01) {
      // 앉아서 두 손으로 가슴을 감싸고 귀를 기울인다
      const k = this.sitK;
      this.legs.forEach((l, i) => {
        l.rotation.x = -1.35 * k;
        l.position.y = 0.34;
        l.rotation.z = (i ? 1 : -1) * 0.12 * k;
      });
      this.arms.forEach((a, i) => a.rotation.set(-1.15 * k, 0, (i ? -1 : 1) * 0.55 * k));
      this.head.rotation.x += 0.3 * k;
      this.head.rotation.z = Math.sin(t * 1.6) * 0.07 * k;
    } else this.legs.forEach(l => (l.rotation.z = 0));
    this.rt += dt * (this.sitK > 0.5 ? 4 : rew ? -22 : spin ? 26 : 1.5 + run * 9);
    this.reels.forEach(r => (r.rotation.z = -this.rt));
    this.blink -= dt;
    if (this.blink < -0.12) this.blink = 1.6 + Math.random() * 3;
    this.face(
      rew
        ? 'rew'
        : st === 'dying' || st === 'dead'
          ? 'dead'
          : st === 'hazard' || (p.inv > 0.8 && this.hurtF)
            ? 'hurt'
            : dash
              ? 'dash'
              : st === 'cut' || sim.dropReady || this.sitK > 0.5 || (it >= 6 && it < 16)
                ? 'happy'
                : it >= 16
                  ? 'blink'
                  : air
                    ? 'air'
                    : this.blink < 0
                      ? 'blink'
                      : 'idle',
    );
    if (p.inv <= 0) this.hurtF = false;
    g.visible = st !== 'dead' && !(p.inv > 0 && st === 'play' && this.hurtF && Math.sin(t * 50) > 0.2);
    this.spin.visible = spin;
    this.spin.rotation.y = -t * 30 * p.face;
    this.spin.material.opacity = 0.4 * Math.sin(Math.min(1, sk * 1.1) * Math.PI);
    this.blades.forEach((m, k) => {
      m.visible = spin || !!hk;
      if (hk) return this.rope(m, k, Math.hypot(hdx, hdy), t);
      if (!spin) return;
      const open = Math.min(1, sk * 5) * Math.min(1, (1 - sk) * 6 + 0.25),
        A = m.geometry.attributes.position,
        M = this.M;
      for (let i = 0; i < M; i++) {
        const u = i / (M - 1),
          a = (-sk * 15 + u * 7.2) * p.face + k * Math.PI,
          R = 0.33 + (0.9 * sim.spinR() + (sim.spinR() - 1) * 0.3) * Math.pow(u, 0.7) * open,
          y = 0.87 - 0.22 * u + Math.sin(u * 9 + sk * 26 + k) * 0.05 * u,
          w = 0.085 * (1 - u * 0.25);
        A.setXYZ(i * 2, Math.cos(a) * R, y - w, Math.sin(a) * R);
        A.setXYZ(i * 2 + 1, Math.cos(a) * R * 1.02, y + w, Math.sin(a) * R * 1.02);
      }
      A.needsUpdate = true;
      m.geometry.computeVertexNormals();
    });
    if (this.wasSpin && !spin) {
      const A = this.blades[0].geometry.attributes.position;
      this.tp.forEach((q, i) => {
        const k = Math.min(this.M - 1, i * 2) * 2;
        q.x = q.px = x + A.getX(k) * 0.6;
        q.y = q.py = y + A.getY(k);
      });
    }
    this.wasSpin = spin;
    this.lamp.position.set(x, y + 1.8, 3.2);
    const mk = sim.title;
    this.lamp.color
      .set(rew ? '#ffb23c' : dash ? '#7fe6ff' : sim.drop ? SONGS[sim.drop.k].col : mk ? SONGS[mk].col : '#ffd9a8')
      .lerp(this.cWhite, sim.drop ? 0 : 0.55);
    this.lamp.intensity = sim.drop ? 34 : 14 + (sim.dropReady ? 8 + Math.sin(t * 8) * 6 : 0);
    this.spin.scale.setScalar(sim.spinR());
    this.looks.update(sim, p, x, y, t, st !== 'dead');
    {
      const w = SongLooks.white(sim);
      this.tail.material.color.copy(w ? this.cWhite : this.cBrown).multiplyScalar(p.wet > 0 ? 0.5 : 1);
      this.tail.material.roughness = p.wet > 0 ? 0.05 : 0.25;
      this.blades.forEach(b => b.material.color.set(w ? '#ffffff' : '#ffffff'));
      this.blades.forEach(b => b.material.emissive.set(w ? '#8f8a80' : '#5a2408'));
    }
    this.tail.material.emissiveIntensity = 1 + sim.flowLv() * 1.6;
    this.tail.material.emissive.set(['#3a1408', '#7a2c08', '#c2480c', '#ff6a1c', '#ff8a2c'][sim.flowLv()]); // 녹음 레벨이 오르면 목도리가 달아오른다
    // 꼬리
    const T = this.tp,
      ax = x - p.face * 0.27,
      ay = y + 0.86;
    if (Math.hypot(T[0].x - ax, T[0].y - ay) > 4)
      T.forEach((q, i) => {
        q.x = q.px = ax - p.face * i * 0.1;
        q.y = q.py = ay;
      });
    T[0].x = ax;
    T[0].y = ay;
    const h = Math.min(dt, 0.033);
    for (let i = 1; i < this.N; i++) {
      const q = T[i],
        vx = (q.x - q.px) * 0.93,
        vy2 = (q.y - q.py) * 0.93;
      q.px = q.x;
      q.py = q.y;
      q.x += vx - p.face * 3.2 * h * h + Math.sin(t * 7 + i * 0.6) * 0.0022;
      q.y += vy2 - 7 * h * h + Math.cos(t * 6 + i * 0.7) * 0.003;
      if (p.ground && q.y < y + 0.06) q.y = y + 0.06;
    }
    for (let k = 0; k < 4; k++)
      for (let i = 1; i < this.N; i++) {
        const a = T[i - 1],
          b = T[i],
          dx = b.x - a.x,
          dy = b.y - a.y,
          d = Math.hypot(dx, dy) || 0.001,
          f = (d - 0.11) / d;
        if (i === 1) {
          b.x -= dx * f;
          b.y -= dy * f;
        } else {
          a.x += dx * f * 0.5;
          a.y += dy * f * 0.5;
          b.x -= dx * f * 0.5;
          b.y -= dy * f * 0.5;
        }
      }
    for (let i = 0; i < this.N; i++) {
      const q = T[i],
        n = T[Math.min(this.N - 1, i + 1)],
        m = T[Math.max(0, i - 1)],
        dx = n.x - m.x,
        dy = n.y - m.y,
        d = Math.hypot(dx, dy) || 1,
        w = 0.075,
        z = -0.12 + Math.sin(t * 5 + i * 0.5) * 0.05;
      this.ta.set([q.x - (dy / d) * w, q.y + (dx / d) * w, z, q.x + (dy / d) * w, q.y - (dx / d) * w, z + 0.05], i * 6);
    }
    this.tg.attributes.position.needsUpdate = true;
    this.tg.computeVertexNormals();
    this.tail.visible = g.visible && !spin && !hk;
  }
  /** 캡스턴까지 뻗은 목도리 한 가닥. 끝은 축에 두 바퀴 감긴다 */
  rope(m, k, len, t) {
    const A = m.geometry.attributes.position,
      M = this.M,
      L = 26,
      side = k ? 0.1 : -0.1;
    for (let i = 0; i < M; i++) {
      if (i < L) {
        const u = i / (L - 1),
          x = side * (1 - u) + (k ? 0.2 : -0.2) * u,
          y = 0.9 + (len + 0.05) * u,
          tw = Math.sin(u * 7 + t * 5 + k * 2) * 0.5;
        A.setXYZ(i * 2, x - 0.075 * Math.cos(tw), y, 0.12 - 0.075 * Math.sin(tw));
        A.setXYZ(i * 2 + 1, x + 0.075 * Math.cos(tw), y, 0.12 + 0.075 * Math.sin(tw));
      } else {
        const a = ((i - L) / (M - L - 1)) * 6.283 * 1.5 * (k ? 1 : -1) + (k ? 0 : Math.PI),
          r = 0.2 + (i - L) * 0.004;
        A.setXYZ(i * 2, Math.cos(a) * r, 0.95 + len + Math.sin(a) * r, 0.05 + k * 0.2);
        A.setXYZ(i * 2 + 1, Math.cos(a) * r, 0.95 + len + Math.sin(a) * r, 0.22 + k * 0.2);
      }
    }
    A.needsUpdate = true;
    m.geometry.computeVertexNormals();
  }
}
