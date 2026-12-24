/** 창밖 풍경과 공기. 구역마다 다른 하늘을 두고, 지금 있는 구역의 것만 보인다. */
import * as THREE from 'three';
import type { ZoneId } from '../engine/types.ts';
import { canvas, mesh, rng, tex } from './kit.ts';
import { B, addMat, deckReel, glowSprite } from './parts.ts';

/** 떠다니는 입자(색, 크기, 진하기, 속도)와 화면 색조(색, 채도, 대비) */
export const LOOK: Record<
  ZoneId,
  { air: [string, number, number, number, number]; tint: [number, number, number]; sat: number; con: number }
> = {
  dock: { air: ['#ffe2b0', 0.05, 0.4, 0.25, -0.12], tint: [1.04, 1, 0.94], sat: 1.05, con: 1.03 },
  server: { air: ['#7feaff', 0.07, 0.55, 0, -2.6], tint: [0.95, 1.03, 1.08], sat: 1.06, con: 1.06 },
  hub: { air: ['#ffe169', 0.06, 0.4, 0.1, 0.9], tint: [1.04, 1.03, 0.94], sat: 0.98, con: 1.03 },
  wet: { air: ['#c8f28a', 0.08, 0.5, -0.35, 0.3], tint: [1, 1.1, 1], sat: 1.03, con: 1.02 },
  anechoic: { air: ['#ffffff', 0.03, 0.15, 0, 0], tint: [0.97, 0.99, 1.06], sat: 0.45, con: 1.16 },
  antenna: { air: ['#d8ccff', 0.05, 0.5, -1.6, -0.5], tint: [1.02, 1, 1.07], sat: 1.06, con: 1.05 },
  core: { air: ['#ff8a2c', 0.09, 0.8, 0.4, 1.9], tint: [1.24, 1.08, 1], sat: 1.04, con: 1.03 },
};

const basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ fog: false, ...o });
const backdrop = (stops: [number, string][], paint?: (g: CanvasRenderingContext2D, r: () => number) => void) => {
  const r = rng(17),
    m = new THREE.Mesh(
      new THREE.PlaneGeometry(150, 84),
      basic({
        map: tex(
          canvas(1024, 576, g => {
            const q = g.createLinearGradient(0, 0, 0, 576);
            for (const [k, c] of stops) q.addColorStop(k, c);
            g.fillStyle = q;
            g.fillRect(0, 0, 1024, 576);
            paint?.(g, r);
          }),
        ),
      }),
    );
  m.position.z = -26;
  return m;
};
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string) => {
  const q = g.createRadialGradient(x, y, 0, x, y, r);
  q.addColorStop(0, c);
  q.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = q;
  g.fillRect(x - r, y - r, r * 2, r * 2);
};
const stars = (n: number, seed: number, size: number, c: string) => {
  const r = rng(seed),
    p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) p.set([(r() - 0.5) * 140, (r() - 0.5) * 78, -14 - r() * 10], i * 3);
  const q = new THREE.BufferGeometry();
  q.setAttribute('position', new THREE.BufferAttribute(p, 3));
  return new THREE.Points(q, new THREE.PointsMaterial({ color: c, size, fog: false }));
};
const planet = (R: number, cols: string[], shade = 0.14) => {
  const r = rng(44),
    m = new THREE.Mesh(
      new THREE.SphereGeometry(R, 56, 36),
      new THREE.MeshLambertMaterial({
        fog: false,
        map: tex(
          canvas(512, 512, g => {
            for (let y = 0; y < 512; y += 2) {
              g.fillStyle = cols[Math.floor((y / 512) * cols.length + Math.sin(y * 0.09) * 0.35 + 0.4) % cols.length];
              g.fillRect(0, y, 512, 2);
            }
            g.fillStyle = `rgba(20,8,6,${shade})`;
            for (let i = 0; i < 300; i++) g.fillRect(r() * 512, r() * 512, 40 + r() * 160, 2);
          }),
        ),
      }),
    );
  return m;
};
type Sky = { g: THREE.Group; up?(t: number): void };

/** 하역 갑판: 해 질 녘의 행성 지평선 위로 화물선이 드나든다 */
const dock = (): Sky => {
  const g = new THREE.Group();
  g.add(
    backdrop([
      [0, '#1c1230'],
      [0.45, '#6a2c3a'],
      [0.7, '#d9682c'],
      [0.82, '#ffc56a'],
      [1, '#ffe0a0'],
    ]),
    stars(160, 3, 0.16, '#ffe9c9'),
  );
  const p = planet(46, ['#b4532c', '#d98a3c', '#8c3a2b', '#e7ab3c', '#a8482a'], 0.2);
  p.position.set(8, -54, -14);
  g.add(p);
  const ships = [0, 1, 2, 3].map(i => {
    const b = B(),
      c = ['#c9502a', '#d99a2e', '#1f8a83', '#b7a27a'];
    b.box(0, 0, 0, 7, 0.7, 1.2, '#3a2620', 0.1).box(3.9, 0.35, 0, 1.4, 1.5, 1.1, '#e6d6b2', 0.15);
    for (let k = 0; k < 4; k++) b.box(-2.7 + k * 1.5, 0.85, 0, 1.35, 1, 1.1, c[(k + i) % 4], 0.05);
    const m = mesh(b, basic({ vertexColors: true }), false),
      l = glowSprite('#ffcf7a', 2.2, 0.8);
    l.position.set(-3.9, 0, 0.4);
    m.add(l);
    const q = new THREE.Group();
    q.add(m);
    q.scale.setScalar(0.5 + i * 0.22);
    g.add(q);
    return q;
  });
  return {
    g,
    up(t) {
      ships.forEach((s, i) => {
        const d = i % 2 ? -1 : 1;
        s.position.set((((t * (0.5 + i * 0.28) + i * 31) % 104) - 52) * d, -3 + i * 4.4 + Math.sin(t * 0.3 + i) * 0.4, -12 + i * 1.5);
        s.scale.x = Math.abs(s.scale.x) * d;
      });
      p.rotation.y = t * 0.008;
    },
  };
};
/** 크롬 서버실: 죽은 위성 고리와, 하늘을 흘러내리는 0 */
const server = (): Sky => {
  const g = new THREE.Group();
  g.add(
    backdrop(
      [
        [0, '#02080e'],
        [0.6, '#06303a'],
        [1, '#0c5a62'],
      ],
      (c, r) => {
        for (let i = 0; i < 5; i++) blob(c, r() * 1024, 380 + r() * 200, 180 + r() * 160, 'rgba(53,230,255,.12)');
      },
    ),
  );
  const zero = tex(
      canvas(512, 512, c => {
        const r = rng(5);
        c.font = '20px monospace';
        for (let x = 0; x < 512; x += 26) {
          const o = r() * 512,
            n = 6 + r() * 14;
          for (let k = 0; k < n; k++) {
            c.fillStyle = `rgba(120,240,255,${(1 - k / n) * 0.75})`;
            c.fillText('0', x, (o - k * 22 + 1024) % 512);
          }
        }
      }),
      { rep: 1 },
    ),
    rain = new THREE.Mesh(new THREE.PlaneGeometry(110, 62), basic({ map: zero, transparent: true, opacity: 0.5, depthWrite: false }));
  zero.repeat.set(3.4, 1.9);
  rain.position.z = -20;
  const moon = new THREE.Mesh(new THREE.SphereGeometry(7, 40, 28), new THREE.MeshLambertMaterial({ color: '#bfe9f2', fog: false }));
  moon.position.set(-16, 6, -16);
  const ring = new THREE.Group(),
    b = B(),
    r = rng(11);
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * 6.283 + r() * 0.05,
      R = 13 + r() * 3.5;
    b.box(
      Math.cos(a) * R,
      (r() - 0.5) * 0.8,
      Math.sin(a) * R,
      0.3 + r() * 0.7,
      0.2 + r() * 0.3,
      0.3 + r() * 0.5,
      r() < 0.2 ? '#ff5a3c' : '#6f929a',
      0.03,
    );
  }
  ring.add(mesh(b, basic({ vertexColors: true }), false));
  ring.position.copy(moon.position);
  ring.rotation.set(0.35, 0, -0.3);
  g.add(rain, moon, ring);
  return {
    g,
    up(t) {
      zero.offset.y = t * 0.09;
      ring.children[0].rotation.y = t * 0.05;
    },
  };
};
/** 릴 샤프트: 창밖에서도 방송국의 거대한 릴이 돈다 */
const hub = (): Sky => {
  const g = new THREE.Group();
  g.add(
    backdrop([
      [0, '#14160a'],
      [0.55, '#4a4a1c'],
      [1, '#a88a2a'],
    ]),
    stars(200, 9, 0.18, '#fff2b0'),
  );
  const big = [-15, 17].map((x, i) => {
    const m = deckReel(13, '#b39a4a', '#4a3416');
    m.material = basic({ vertexColors: true, color: '#9a8c5a' });
    m.position.set(x, i ? 5 : -3, -16 + i);
    m.scale.z = 2;
    g.add(m);
    return m;
  });
  const cars = [0, 1, 2].map(i => {
    const b = B();
    b.box(0, 0, 0, 2.4, 1.4, 1, '#f0c63a', 0.2)
      .box(0, 0.1, 0.5, 1.9, 0.6, 0.06, '#fff6cf', 0.05)
      .box(0, 0.95, 0, 0.1, 0.7, 0.1, '#2a2a12', 0);
    const m = mesh(b, basic({ vertexColors: true }), false);
    g.add(m);
    return m;
  });
  const wire = B();
  wire.box(0, 0, 0, 130, 0.07, 0.07, '#2a2a12', 0);
  const w = mesh(wire, basic({ vertexColors: true }), false);
  w.position.set(0, 3.35, -9);
  g.add(w);
  return {
    g,
    up(t) {
      big.forEach((m, i) => (m.rotation.z = -t * (i ? 0.05 : 0.07)));
      cars.forEach((m, i) => m.position.set(((t * 1.5 + i * 34) % 102) - 51, 2.05 + Math.sin(t + i) * 0.05, -9));
    },
  };
};
/** 습식 보관고: 가스 행성의 구름 속. 비와 번개 */
const wet = (): Sky => {
  const g = new THREE.Group(),
    cloud = (seed: number, c: string) =>
      tex(
        canvas(1024, 256, q => {
          const r = rng(seed);
          for (let i = 0; i < 70; i++) {
            const x = r() * 1024,
              y = 40 + r() * 176,
              R = 30 + r() * 70;
            for (const d of [-1024, 0, 1024]) blob(q, x + d, y, R, c);
          }
        }),
        { rep: 1 },
      );
  const back = backdrop([
    [0, '#0b1a12'],
    [0.5, '#2f5a3a'],
    [1, '#8fae5a'],
  ]);
  g.add(back);
  const L = [
    [cloud(2, 'rgba(150,190,110,.28)'), -20, 0.006, 0],
    [cloud(6, 'rgba(60,96,64,.45)'), -15, 0.013, -5],
  ].map(([m, z, v, y]: any) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(150, 44), basic({ map: m, transparent: true, depthWrite: false }));
    p.position.set(0, y, z);
    g.add(p);
    return { m, v };
  });
  const rain = tex(
    canvas(256, 256, q => {
      const r = rng(8);
      q.strokeStyle = 'rgba(210,245,215,.5)';
      for (let i = 0; i < 46; i++) {
        const x = r() * 256,
          y = r() * 256;
        q.beginPath();
        q.moveTo(x, y);
        q.lineTo(x - 5, y + 26 + r() * 20);
        q.stroke();
      }
    }),
    { rep: 1 },
  );
  rain.repeat.set(7, 4);
  const rp = new THREE.Mesh(new THREE.PlaneGeometry(130, 74), basic({ map: rain, transparent: true, opacity: 0.55, depthWrite: false }));
  rp.position.z = -6;
  const bolt = new THREE.Mesh(new THREE.PlaneGeometry(150, 84), addMat('#d8ffc0', 0));
  bolt.position.z = -18;
  g.add(rp, bolt);
  return {
    g,
    up(t) {
      for (const q of L) q.m.offset.x = t * q.v;
      rain.offset.set(t * 0.06, t * 1.5);
      const k = t % 9.7;
      bolt.material.opacity = k < 0.09 || (k > 0.16 && k < 0.24) ? 0.45 : Math.max(0, 0.28 - k) * 0.6;
    },
  };
};
/** 무향 녹음실: 아무것도 없는 하늘에 가려진 흰 달 하나 */
const anechoic = (): Sky => {
  const g = new THREE.Group();
  g.add(
    backdrop([
      [0, '#020204'],
      [1, '#0b0d16'],
    ]),
    stars(26, 21, 0.14, '#ffffff'),
  );
  const halo = new THREE.Mesh(new THREE.RingGeometry(6.8, 7.15, 90), basic({ color: '#eef2ff' })),
    disc = new THREE.Mesh(new THREE.CircleGeometry(6.85, 60), basic({ color: '#030308' }));
  halo.position.set(6, 3, -14);
  disc.position.set(6.1, 2.95, -13.9);
  g.add(halo, disc);
  return { g, up: t => void (disc.position.x = 6.1 + Math.sin(t * 0.05) * 0.35) };
};
/** 안테나 외벽: 성운, 고리 행성, 별똥별 */
const antenna = (): Sky => {
  const g = new THREE.Group();
  g.add(
    backdrop(
      [
        [0, '#05030c'],
        [1, '#150c2a'],
      ],
      (c, r) => {
        for (let i = 0; i < 16; i++)
          blob(
            c,
            100 + r() * 860,
            80 + r() * 420,
            90 + r() * 190,
            ['rgba(120,80,220,.2)', 'rgba(210,70,160,.13)', 'rgba(60,110,230,.16)'][i % 3],
          );
      },
    ),
    stars(700, 44, 0.2, '#fff2e0'),
    stars(60, 45, 0.42, '#bfb0ff'),
  );
  const p = planet(9, ['#e2622b', '#e7ab3c', '#efe0c0', '#c9502a', '#8c3a2b', '#2a9d95', '#efe0c0']);
  p.position.set(11, 5, -13);
  p.rotation.z = 0.35;
  const rg = new THREE.Mesh(
    new THREE.RingGeometry(11.5, 16.5, 80, 1),
    basic({ color: '#e7ab3c', transparent: true, opacity: 0.4, side: THREE.DoubleSide }),
  );
  rg.position.copy(p.position);
  rg.rotation.set(1.25, 0.3, 0.1);
  g.add(p, rg);
  const met = [0, 1, 2].map(() => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.09), addMat('#fff', 0));
    m.rotation.z = -0.5;
    g.add(m);
    return m;
  });
  return {
    g,
    up(t) {
      p.rotation.y = t * 0.02;
      met.forEach((m, i) => {
        const k = (t * 0.55 + i * 1.37) % 4,
          u = Math.min(1, k * 1.6);
        m.position.set(-30 + i * 22 + u * 26, 20 - u * 14 - i * 3, -10);
        m.material.opacity = u < 1 ? Math.sin(u * Math.PI) * 0.8 : 0;
      });
    },
  };
};
/** 메탈 코어: 창을 가득 메운 항성의 표면 */
const core = (): Sky => {
  const g = new THREE.Group(),
    fire = tex(
      canvas(1024, 512, c => {
        const r = rng(13);
        c.fillStyle = '#c8380c';
        c.fillRect(0, 0, 1024, 512);
        for (let i = 0; i < 420; i++)
          blob(c, r() * 1024, r() * 512, 14 + r() * 46, ['rgba(255,170,50,.4)', 'rgba(120,14,4,.5)', 'rgba(255,90,20,.4)'][i % 3]);
      }),
      { rep: 1 },
    );
  fire.repeat.set(3, 2);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(40, 64, 40), basic({ map: fire }));
  sun.position.set(4, -34, -30);
  g.add(
    backdrop([
      [0, '#120304'],
      [0.5, '#4a0e08'],
      [1, '#a8300c'],
    ]),
    sun,
  );
  const arcs = [-13, 3, 17].map((x, i) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(4 + i, 0.32, 8, 40, Math.PI), basic({ color: ['#ff9a3c', '#ff6a1c', '#ffb850'][i] }));
    m.position.set(x, 4.6 - Math.abs(x - 4) * 0.16, -12);
    g.add(m);
    return m;
  });
  return {
    g,
    up(t) {
      fire.offset.set(t * 0.006, t * 0.002);
      arcs.forEach((m, i) => m.scale.set(1, 0.7 + Math.sin(t * 0.7 + i * 2) * 0.35, 1));
    },
  };
};

export function buildSpace() {
  const G = new THREE.Group(),
    make: Record<ZoneId, () => Sky> = { dock, server, hub, wet, anechoic, antenna, core },
    made: Partial<Record<ZoneId, Sky>> = {};
  let cur: ZoneId | null = null;
  G.userData.show = (z: ZoneId) => {
    if (cur === z) return;
    cur = z;
    made[z] ??= make[z]();
    if (!made[z]!.g.parent) G.add(made[z]!.g);
    for (const k in made) made[k as ZoneId]!.g.visible = k === z;
  };
  G.userData.up = (t: number) => cur && made[cur]!.up?.(t);
  return G;
}
