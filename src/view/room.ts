// 방의 고정 지형과 배경을 하나의 메시 묶음으로 굽는다
import * as THREE from 'three';
import { T } from '../engine/constants.ts';
import type { Palette, Room, World } from '../engine/types.ts';
import { ZONES } from '../zones/index.ts';
import { STAGES } from '../zones/views.ts';
import { Builder, MAT, canvas, decalTex, mesh, panelTex, rng, tex } from './kit.ts';
import type { Stage } from './stagekit.ts';
export const FZ = 1.5,
  WALL = -4.6;
const solid = t => t === T.SOLID || t === T.CONV_L || t === T.CONV_R;
export let decal: any, mats: any;
export function initWorldMats() {
  decal = decalTex();
  const pt = panelTex();
  mats = {
    panel: new THREE.MeshStandardMaterial({ map: pt, vertexColors: true, roughness: 0.72, metalness: 0.03 }),
    decal: new THREE.MeshStandardMaterial({
      map: decal.map,
      emissiveMap: decal.emissiveMap,
      emissive: '#ffffff',
      emissiveIntensity: 1.5,
      roughness: 0.5,
    }),
    chrome: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16, metalness: 0.8, envMapIntensity: 2.6 }),
    noise: (() => {
      const c = canvas(64, 128, (g, w, h) => {
          const r = rng(5);
          for (let y = 0; y < h; y += 2)
            for (let x = 0; x < w; x += 2) {
              const v = r();
              g.fillStyle = `rgba(${(200 + v * 55) | 0},${(225 + v * 30) | 0},255,${v > 0.45 ? 0.25 + v * 0.6 : 0.08})`;
              g.fillRect(x, y, 2, 2);
            }
        }),
        t = tex(c, { near: 1, rep: 1 });
      return new THREE.MeshBasicMaterial({
        map: t,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        color: '#8fb4d8',
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      });
    })(),
    // 떨어지는 물과 고인 물
    fall: new THREE.MeshBasicMaterial({
      map: tex(
        canvas(64, 256, (g, w, h) => {
          const r = rng(9);
          g.fillStyle = 'rgba(150,225,205,.4)';
          g.fillRect(0, 0, w, h);
          for (let i = 0; i < 70; i++) {
            g.fillStyle = `rgba(235,255,248,${0.2 + r() * 0.6})`;
            g.fillRect((r() * w) | 0, (r() * h) | 0, 1 + r() * 3, 20 + r() * 70);
          }
        }),
        { rep: 1 },
      ),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      opacity: 0.8,
    }),
    water: new THREE.MeshStandardMaterial({
      color: '#5fae92',
      emissive: '#0f3a30',
      transparent: true,
      opacity: 0.8,
      roughness: 0.12,
      metalness: 0.35,
      side: THREE.DoubleSide,
      map: tex(
        canvas(256, 64, (g, w, h) => {
          const r = rng(3);
          g.fillStyle = '#8fc9b4';
          g.fillRect(0, 0, w, h);
          for (let i = 0; i < 60; i++) {
            g.fillStyle = r() > 0.5 ? 'rgba(240,255,250,.55)' : 'rgba(20,70,60,.35)';
            g.fillRect(r() * w, r() * h, 20 + r() * 60, 1 + r() * 2);
          }
        }),
        { rep: 1 },
      ),
    }),
    conv: (() => {
      const c = canvas(128, 32, g => {
          g.fillStyle = '#2b2422';
          g.fillRect(0, 0, 128, 32);
          g.fillStyle = '#e7ab3c';
          for (const x of [10, 74]) {
            g.beginPath();
            g.moveTo(x, 4);
            g.lineTo(x + 18, 4);
            g.lineTo(x + 34, 16);
            g.lineTo(x + 18, 28);
            g.lineTo(x, 28);
            g.lineTo(x + 16, 16);
            g.fill();
          }
        }),
        mk = () => new THREE.MeshStandardMaterial({ map: tex(c, { rep: 1 }), roughness: 0.8 });
      return { 1: mk(), '-1': mk() };
    })(),
  };
}
export const dq = (b, n, x, y, z, w, h) => {
  const [u0, v0, u1, v1] = decal.uv(n);
  b.quad([x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], '#ffffff', [u0, v0, u1, v1]);
};
// 회색 방: 구역 색만 옅게 남긴 격자. 아직 만들지 않은 곳이라는 표시이기도 하다
const GRAY: Stage = { decals: [], build() {} };
const grayed = (p: Palette): Palette => {
  const m = (c: string, g: string, k: number) => '#' + new THREE.Color(g).lerp(new THREE.Color(c), k).getHexString();
  return {
    ...p,
    wall: m(p.wall, '#a3a3a6', 0.22),
    wall2: m(p.wall2, '#96969a', 0.22),
    deep: '#1b1b1e',
    lip: m(p.lip, '#d8d8da', 0.5),
    lip2: '#4d4d52',
    bg: '#3b3b40',
    bg2: '#33333a',
    acc2: '#bdbdc0',
  };
};
const nameSign = (r: Room, col: string) => {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 3),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      map: tex(
        canvas(768, 192, (g: CanvasRenderingContext2D) => {
          g.textAlign = 'center';
          g.fillStyle = col;
          g.font = '72px Galmuri11, sans-serif';
          g.fillText(r.name, 384, 88);
          g.fillStyle = '#d8d8da';
          g.font = '34px Galmuri11, sans-serif';
          g.fillText('회색 맵 · 지형만 있음', 384, 150);
        }),
      ),
    }),
  );
  m.position.set(r.x + r.W / 2, r.y + Math.min(r.H / 2, 10), WALL + 0.1);
  return m;
};
export function buildRoom(W: World, r: Room, scr: any) {
  const Z = ZONES[r.zone],
    D0 = r.gray ? GRAY : STAGES[r.zone],
    G = new THREE.Group(),
    P = r.gray ? grayed(Z.palette) : Z.palette,
    R = rng(r.x * 31 + r.y * 7 + 5),
    pan = new Builder(),
    lit = new Builder(),
    glo = new Builder(),
    dec = new Builder(),
    met = new Builder(),
    scrB = [0, 1, 2, 3].map(() => new Builder());
  const X0 = r.x,
    Y0 = r.y,
    X1 = X0 + r.W,
    Y1 = Y0 + r.H,
    S = (x, y) => solid(W.at(x, y)),
    anim = [];
  // 바깥 테두리에 이어진 덩어리만 벽까지 깊게 뻗는다
  const mass = new Set(),
    q = [];
  const key = (x, y) => y * W.W + x;
  for (let y = Y0; y < Y1; y++)
    for (let x = X0; x < X1; x++)
      if ((x === X0 || x === X1 - 1 || y === Y0 || y === Y1 - 1) && S(x, y)) {
        mass.add(key(x, y));
        q.push([x, y]);
      }
  while (q.length) {
    const [x, y] = q.pop();
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const i = x + a,
        j = y + b;
      if (i >= X0 && i < X1 && j >= Y0 && j < Y1 && S(i, j) && !mass.has(key(i, j))) {
        mass.add(key(i, j));
        q.push([i, j]);
      }
    }
  }
  const back = (x, y) => (mass.has(key(x, y)) ? WALL : -1.4);
  const dist = (x, y) => {
    for (let d = 1; d < 4; d++)
      for (let j = -d; j <= d; j++)
        for (let i = -d; i <= d; i++) if (Math.max(Math.abs(i), Math.abs(j)) === d && !S(x + i, y + j) && x + i > 0 && y + j > 0) return d;
    return 4;
  };
  const col = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString();
  const cell = () => {
    const i = (R() * 64) | 0,
      u = (i % 8) / 8,
      v = 1 - (i >> 3) / 8,
      e = 0.003;
    return [u + e, v - 1 / 8 + e, u + 1 / 8 - e, v - e];
  };
  const used = new Set<number>();
  for (let y = Y0; y < Y1; y++)
    for (let x = X0; x < X1; x++) {
      const t = W.at(x, y);
      if (solid(t)) {
        const d = dist(x, y),
          k = [0, 0, 0.42, 0.72, 0.86][d],
          z0 = back(x, y),
          c = col(R() < 0.25 ? P.wall2 : P.wall, P.deep, k);
        pan.quad([x, y, FZ], [x + 1, y, FZ], [x + 1, y + 1, FZ], [x, y + 1, FZ], c, cell());
        const c2 = col(P.wall2, P.deep, 0.25);
        if (!S(x, y + 1)) pan.quad([x, y + 1, FZ], [x + 1, y + 1, FZ], [x + 1, y + 1, z0], [x, y + 1, z0], P.wall, cell());
        if (!S(x, y - 1)) pan.quad([x, y, z0], [x + 1, y, z0], [x + 1, y, FZ], [x, y, FZ], c2, cell());
        if (!S(x + 1, y)) pan.quad([x + 1, y, FZ], [x + 1, y, z0], [x + 1, y + 1, z0], [x + 1, y + 1, FZ], c2, cell());
        if (!S(x - 1, y)) pan.quad([x, y, z0], [x, y, FZ], [x, y + 1, FZ], [x, y + 1, z0], c2, cell());
      } else if (t === T.SPIKE_U && D0.water) {
        // 습식 보관고의 가시 자리는 물이다. 아래에서 한꺼번에 채운다
      } else if (t === T.SPIKE_U || t === T.SPIKE_D) {
        const u = t === T.SPIKE_U;
        for (let i = 0; i < 3; i++)
          for (const z of [-0.7, 0.15, 0.95]) {
            const xx = x + 0.18 + i * 0.32,
              h = 0.5 + R() * 0.16;
            met.cyl(xx, u ? y + h / 2 : y + 1 - h / 2, z, u ? 0.12 : 0, h, 'y', P.spike || '#c9c2b8', 6, u ? 0 : 0.12);
            lit.cyl(xx, u ? y + 0.05 : y + 0.95, z, 0.15, 0.1, 'y', P.lip, 6);
          }
      }
      if (t === T.ONEWAY) {
        met.box(x + 0.5, y + 0.88, 0, 0.98, 0.2, 2.3, '#8d8073', 0.04);
        for (let i = 0; i < 4; i++) lit.box(x + 0.14 + i * 0.24, y + 0.97, 0, 0.1, 0.06, 2.1, P.lip2, 0.01);
        glo.box(x + 0.5, y + 0.87, 1.16, 0.5, 0.06, 0.03, P.acc, 0);
      }
    }
  // 모서리 립: 윗면/아랫면/옆면
  const runs = (x0, x1, f, fn) => {
    let s = null;
    for (let i = x0; i <= x1; i++) {
      const v = i < x1 && f(i);
      if (v && s === null) s = i;
      if (!v && s !== null) {
        fn(s, i);
        s = null;
      }
    }
  };
  for (let y = Y0; y < Y1; y++) {
    runs(
      X0,
      X1,
      x => S(x, y) && !S(x, y + 1),
      (a, b) => {
        (D0.chrome ? met : lit).box((a + b) / 2, y + 0.87, FZ + 0.03, b - a + 0.06, 0.26, 0.22, P.lip, 0.05);
        (D0.glowLip ? glo : lit).box((a + b) / 2, y + 0.69, FZ + 0.02, b - a, 0.1, 0.14, P.acc2, 0.02);
        lit.box((a + b) / 2, y + 0.6, FZ + 0.015, b - a, 0.06, 0.1, P.lip2, 0.02);
      },
    );
    runs(
      X0,
      X1,
      x => S(x, y) && !S(x, y - 1),
      (a, b) => {
        lit.box((a + b) / 2, y + 0.1, FZ + 0.02, b - a + 0.04, 0.22, 0.18, P.lip2, 0.05);
        for (let x = a + 1; x < b - 0.5; x += 3) if (R() < 0.8) glo.box(x + 0.5, y - 0.01, FZ - 0.5, 0.9, 0.05, 0.12, P.key, 0);
      },
    );
  }
  for (let x = X0; x < X1; x++)
    for (const s of [1, -1])
      runs(
        Y0,
        Y1,
        y => S(x, y) && !S(x + s, y),
        (a, b) => lit.box(x + (s > 0 ? 0.95 : 0.05), (a + b) / 2, FZ + 0.02, 0.16, b - a, 0.16, P.lip2, 0.04),
      );
  // 컨베이어, 노이즈
  for (let y = Y0; y < Y1; y++)
    for (const [tt, d] of [
      [T.CONV_R, 1],
      [T.CONV_L, -1],
    ])
      runs(
        X0,
        X1,
        x => W.at(x, y) === tt,
        (a, b) => {
          const g = new Builder();
          g.quad(
            [a, y + 1.03, 1.35],
            [b, y + 1.03, 1.35],
            [b, y + 1.03, -1.35],
            [a, y + 1.03, -1.35],
            '#ffffff',
            d > 0 ? [0, 0, (b - a) / 3, 1] : [(b - a) / 3, 0, 0, 1],
          );
          const m = mesh(g, mats.conv[d]);
          m.castShadow = false;
          G.add(m);
          for (const x of [a + 0.1, b - 0.1]) met.cyl(x, y + 0.85, 0, 0.2, 3.1, 'z', '#8d8073', 12);
        },
      );
  if (D0.water) {
    const wb = new Builder(),
      top = 1.15;
    for (let y = Y0; y < Y1; y++)
      runs(
        X0,
        X1,
        x => W.at(x, y) === T.SPIKE_U,
        (a, b) => {
          const n = (b - a) / 6;
          wb.quad([a, y + top, 1.35], [b, y + top, 1.35], [b, y + top, WALL], [a, y + top, WALL], '#ffffff', [0, 0, n, 2]);
          wb.quad([a, y, 1.36], [b, y, 1.36], [b, y + top, 1.36], [a, y + top, 1.36], '#5a9a86', [0, 0, n, 0.5]);
          glo.box((a + b) / 2, y + top, 1.38, b - a, 0.05, 0.03, '#d8fff0', 0);
        },
      );
    if (!wb.empty) {
      const m = mesh(wb, mats.water, false);
      m.renderOrder = 4;
      G.add(m);
    }
  }
  const nb = new Builder();
  for (let x = X0; x < X1; x++)
    runs(
      Y0,
      Y1,
      y => W.at(x, y) === T.NOISE,
      (a, b) => {
        for (const z of [-1, 1])
          nb.quad([x + 0.02, a, z], [x + 0.98, a, z], [x + 0.98, b, z], [x + 0.02, b, z], '#fff', [R(), R(), R() + 0.5, R() + (b - a) / 6]);
        for (const y of [a + 0.06, b - 0.06]) {
          lit.box(x + 0.5, y, 0, 1.04, 0.16, 3.2, P.lip2, 0.04);
          glo.box(x + 0.5, y, 1.62, 0.7, 0.08, 0.04, '#bfe6ff', 0);
        }
      },
    );
  if (!nb.empty) {
    const m = mesh(nb, mats.noise, false);
    m.renderOrder = 5;
    G.add(m);
  }
  // 앞면 장식: 넓은 덩어리에만
  const place = (n, w, h) => {
    for (let tr = 0; tr < 14; tr++) {
      const x = X0 + ((R() * (r.W - w)) | 0),
        y = Y0 + ((R() * (r.H - h)) | 0);
      let ok = true;
      for (let j = 0; j < h && ok; j++)
        for (let i = 0; i < w && ok; i++) if (!S(x + i, y + j) || used.has(key(x + i, y + j)) || !S(x + i, y + j + 1)) ok = false;
      if (!ok) continue;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add(key(x + i, y + j));
      dq(dec, n, x + 0.06, y + 0.06, FZ + 0.03, w - 0.12, h - 0.12);
      lit.box(x + w / 2, y + h / 2, FZ, w - 0.02, h - 0.02, 0.04, P.lip2, 0.01);
      return;
    }
  };
  const DS: Record<string, number[]> = {
    slot: [3, 2],
    keys: [3, 1],
    ports: [2, 2],
    reel: [2, 2],
    bars: [2, 2],
    tapes: [3, 2],
    wave: [2, 2],
    zero: [3, 1],
    rack: [2, 2],
    cargo: [3, 2],
    bigvu: [4, 2],
    lamp: [1, 1],
    warn: [1, 1],
    type1: [3, 1],
    type2: [3, 1],
    type3: [3, 1],
    type4: [3, 1],
    type5: [3, 1],
  };
  for (let i = 0; D0.decals.length && i < (r.W * r.H) / 40; i++) {
    const n = D0.decals[(R() * D0.decals.length) | 0];
    (place as any)(n, ...(DS[n] || [2, 1]));
  }
  // ---- 뒷벽
  const win = (x, y) => r.windows.some(([a, b, w, h]) => x >= X0 + a && x < X0 + a + w && y >= Y0 + b && y < Y0 + b + h);
  if (!D0.open)
    for (let y = Y0; y < Y1; y++)
      for (let x = X0; x < X1; x++) {
        if (win(x, y) || (mass.has(key(x, y)) && dist(x, y) > 1)) continue;
        const h = (y - Y0) / r.H;
        pan.quad(
          [x, y, WALL],
          [x + 1, y, WALL],
          [x + 1, y + 1, WALL],
          [x, y + 1, WALL],
          col(P.bg, P.bg2, R() * 0.5 + 0.5 * (1 - h)),
          cell(),
        );
      }
  for (const [a, b, w, h] of r.windows) {
    const x = X0 + a,
      y = Y0 + b;
    for (const [cx, cy, ww, hh] of [
      [x + w / 2, y, w + 0.6, 0.5],
      [x + w / 2, y + h, w + 0.6, 0.5],
      [x, y + h / 2, 0.5, h],
      [x + w, y + h / 2, 0.5, h],
    ])
      lit.box(cx, cy, WALL + 0.15, ww, hh, 0.7, P.lip2, 0.1);
    for (let i = 3; i < w; i += 3) lit.box(x + i, y + h / 2, WALL, 0.22, h, 0.3, P.lip2, 0.05);
    glo.box(x + w / 2, y + 0.3, WALL + 0.35, w * 0.8, 0.05, 0.05, P.acc, 0);
  }
  // 벽을 가로지르는 세 줄 띠: 카세트 라벨 색
  if (D0.band)
    for (const [dy, c, h] of [
      [0, P.lip, 0.5],
      [-0.55, P.acc2, 0.26],
      [-0.88, '#e8dcc0', 0.14],
    ] as [number, string, number][])
      for (let x = X0 + 1; x < X1 - 1; x++) {
        const y = Y0 + r.H * 0.42 + dy;
        if (!win(x, y | 0) && !mass.has(key(x, y | 0)))
          pan.quad(
            [x, y, WALL + 0.02],
            [x + 1, y, WALL + 0.02],
            [x + 1, y + h, WALL + 0.02],
            [x, y + h, WALL + 0.02],
            col(c, P.bg2, 0.25),
            cell(),
          );
      }
  if (r.gray) G.add(nameSign(r, P.lip));
  // 구역마다 완전히 다른 소품을 놓는다
  const floors = [];
  for (let y = Y0 + 1; y < Y1 - 5; y++)
    runs(
      X0,
      X1,
      x => S(x, y) && mass.has(key(x, y)) && !S(x, y + 1) && !S(x, y + 2) && !S(x, y + 3) && !S(x, y + 4),
      (a, b) => {
        if (b - a > 3) floors.push([a, b, y + 1]);
      },
    );
  const dks = r.ents.filter(e => e.type === 'deck' || e.type === 'ability'),
    clear = (x, y, w) =>
      !dks.some(d =>
        d.type === 'deck' ? Math.abs(d.y - y) < 1 && x + w > d.x - 1.2 && x < d.x + 3.4 : x + w > d.x - 0.8 && x < d.x + 1.8,
      );
  const scrQ = (x, y, z, w, h) =>
    scrB[(R() * 4) | 0].quad([x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], '#fff', [0, 0, 1, 1]);
  D0.build({
    G,
    W,
    r,
    P,
    R,
    X0,
    Y0,
    X1,
    Y1,
    S,
    T,
    win,
    mass: (x, y) => mass.has(key(x, y)),
    runs,
    floors,
    clear,
    lit,
    glo,
    met,
    dec,
    scrQ,
    dq,
    anim,
    col,
    WALL,
    FZ,
  });
  for (const [b, m, s] of [
    [pan, mats.panel, 1],
    [lit, MAT.lit, 1],
    [met, D0.chrome ? mats.chrome : MAT.metal, 1],
    [glo, MAT.glow, 0],
    [dec, mats.decal, 1],
  ])
    if (!b.empty) {
      const o = mesh(b, m, !!s);
      if (m === mats.decal) o.castShadow = false;
      G.add(o);
    }
  scrB.forEach((b, i) => {
    if (!b.empty) {
      const o = mesh(b, scr.S[i].m, false);
      G.add(o);
    }
  });
  G.userData = { anim, room: r };
  G.traverse((o: any) => {
    o.matrixAutoUpdate = anim.some((a: any) => a[0] === o);
    o.updateMatrix();
  });
  return G;
}
// 창밖의 우주
export function buildSpace() {
  const G = new THREE.Group(),
    r = rng(44),
    n = 900,
    p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    p[i * 3] = (r() - 0.5) * 150;
    p[i * 3 + 1] = (r() - 0.5) * 90;
    p[i * 3 + 2] = -r() * 12;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(p, 3));
  G.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffe9c9', size: 0.22, fog: false })));
  const pt = tex(
    canvas(512, 512, g => {
      const c = ['#e2622b', '#e7ab3c', '#efe0c0', '#c9502a', '#8c3a2b', '#e7ab3c', '#2a9d95', '#efe0c0', '#e2622b'];
      for (let y = 0; y < 512; y += 2) {
        g.fillStyle = c[Math.floor((y / 512) * 9 + Math.sin(y * 0.09) * 0.35 + 0.4) % 9];
        g.fillRect(0, y, 512, 2);
      }
      g.fillStyle = 'rgba(40,16,10,.14)';
      for (let i = 0; i < 300; i++) g.fillRect(r() * 512, r() * 512, 40 + r() * 160, 2);
    }),
  );
  const pl = new THREE.Mesh(new THREE.SphereGeometry(11, 48, 32), new THREE.MeshLambertMaterial({ map: pt, fog: false }));
  pl.position.set(9, 3, -16);
  pl.rotation.z = 0.35;
  G.add(pl);
  const rg = new THREE.Mesh(
    new THREE.RingGeometry(14, 20, 80, 1),
    new THREE.MeshBasicMaterial({ color: '#e7ab3c', transparent: true, opacity: 0.38, side: THREE.DoubleSide, fog: false }),
  );
  rg.position.copy(pl.position);
  rg.rotation.set(1.25, 0.3, 0.1);
  G.add(rg);
  G.userData.planet = pl;
  return G;
}
