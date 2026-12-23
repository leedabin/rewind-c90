// 모델을 만드는 공용 도구: 모따기 상자, 원기둥, 캔버스 텍스처, 재질
import * as THREE from 'three';
export const rng = s => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const C = new THREE.Color();
export class Builder {
  [k: string]: any;
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.u = [];
  }
  tri(a, b, c, col, ua = [0, 0], ub = [0, 0], uc = [0, 0], nn?) {
    const ux = b[0] - a[0],
      uy = b[1] - a[1],
      uz = b[2] - a[2],
      vx = c[0] - a[0],
      vy = c[1] - a[1],
      vz = c[2] - a[2];
    let n = nn;
    if (!n) {
      n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      const l = Math.hypot(...n) || 1;
      n = n.map(q => q / l);
    }
    this.p.push(...a, ...b, ...c);
    this.n.push(...n, ...n, ...n);
    C.set(col);
    for (let i = 0; i < 3; i++) this.c.push(C.r, C.g, C.b);
    this.u.push(...ua, ...ub, ...uc);
    return this;
  }
  quad(a, b, c, d, col, uv?) {
    const [u0, v0, u1, v1] = uv || [0, 0, 0, 0];
    this.tri(a, b, c, col, [u0, v0], [u1, v0], [u1, v1]);
    return this.tri(a, c, d, col, [u0, v0], [u1, v1], [u0, v1]);
  }
  // 중심 (x,y,z), 크기 (w,h,d), 모따기 b
  box(x, y, z, w, h, d, col, b = 0.06) {
    b = Math.min(b, w / 2.01, h / 2.01, d / 2.01);
    const X = w / 2,
      Y = h / 2,
      Z = d / 2,
      P = (sx, sy, sz, k) => [x + sx * (X - (k === 0 ? 0 : b)), y + sy * (Y - (k === 1 ? 0 : b)), z + sz * (Z - (k === 2 ? 0 : b))];
    const F = (a, b2, c, d2) => this.quad(a, b2, c, d2, col);
    for (const s of [1, -1]) {
      const o = (a, b2, c, d2) => (s > 0 ? F(a, b2, c, d2) : F(d2, c, b2, a));
      o(P(-1, -1, s, 2), P(1, -1, s, 2), P(1, 1, s, 2), P(-1, 1, s, 2));
      o(P(s, -1, 1, 0), P(s, -1, -1, 0), P(s, 1, -1, 0), P(s, 1, 1, 0));
      o(P(-1, s, 1, 1), P(1, s, 1, 1), P(1, s, -1, 1), P(-1, s, -1, 1));
    }
    if (b > 0.001)
      for (const s of [1, -1])
        for (const q of [1, -1]) {
          const f = s * q > 0,
            o = (a, b2, c, d2) => (f ? F(a, b2, c, d2) : F(d2, c, b2, a));
          o(P(s, -1, q, 2), P(s, -1, q, 0), P(s, 1, q, 0), P(s, 1, q, 2));
          o(P(-1, s, q, 2), P(1, s, q, 2), P(1, s, q, 1), P(-1, s, q, 1));
          o(P(s, q, 1, 0), P(s, q, -1, 0), P(s, q, -1, 1), P(s, q, 1, 1));
          for (const r of [1, -1]) {
            const A = P(s, q, r, 0),
              B = P(s, q, r, 1),
              D = P(s, q, r, 2);
            s * q * r > 0 ? this.tri(A, B, D, col) : this.tri(D, B, A, col);
          }
        }
    return this;
  }
  // 축 a('x','y','z') 방향 원기둥. r2로 원뿔도 된다
  cyl(x, y, z, r, len, a, col, seg = 16, r2 = r) {
    const m = (cs, sn, t, R) =>
        a === 'z' ? [x + cs * R, y + sn * R, z + t] : a === 'y' ? [x + sn * R, y + t, z + cs * R] : [x + t, y + cs * R, z + sn * R],
      h = len / 2;
    for (let i = 0; i < seg; i++) {
      const A = (i / seg) * Math.PI * 2,
        B = ((i + 1) / seg) * Math.PI * 2,
        c0 = Math.cos(A),
        s0 = Math.sin(A),
        c1 = Math.cos(B),
        s1 = Math.sin(B);
      const nb = this.n.length;
      this.quad(m(c0, s0, -h, r), m(c1, s1, -h, r), m(c1, s1, h, r2), m(c0, s0, h, r2), col);
      const N = (cs, sn) => (a === 'z' ? [cs, sn, 0] : a === 'y' ? [sn, 0, cs] : [0, cs, sn]),
        n0 = N(c0, s0),
        n1 = N(c1, s1);
      [n0, n1, n1, n0, n1, n0].forEach((v, k) => {
        for (let q = 0; q < 3; q++) this.n[nb + k * 3 + q] = v[q];
      });
      if (r2 > 0) this.tri(m(0, 0, h, 0), m(c0, s0, h, r2), m(c1, s1, h, r2), col);
      this.tri(m(0, 0, -h, 0), m(c1, s1, -h, r), m(c0, s0, -h, r), col);
    }
    return this;
  }
  ring(x, y, z, R, r, a, col, s1 = 20, s2 = 8) {
    const P = (i, j) => {
      const A = (i / s1) * Math.PI * 2,
        B = (j / s2) * Math.PI * 2,
        q = R + r * Math.cos(B),
        k = r * Math.sin(B),
        c = Math.cos(A),
        s = Math.sin(A);
      return a === 'z' ? [x + q * c, y + q * s, z + k] : a === 'y' ? [x + q * s, y + k, z + q * c] : [x + k, y + q * c, z + q * s];
    };
    for (let i = 0; i < s1; i++) for (let j = 0; j < s2; j++) this.quad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1), col);
    return this;
  }
  ball(x, y, z, rx, ry, rz, col, s = 14) {
    const P = (i, j) => {
        const A = (i / s) * Math.PI * 2,
          B = (j / (s / 2)) * Math.PI - Math.PI / 2;
        return [Math.cos(B) * Math.sin(A), Math.sin(B), Math.cos(B) * Math.cos(A)];
      },
      Q = n => [x + n[0] * rx, y + n[1] * ry, z + n[2] * rz];
    for (let i = 0; i < s; i++)
      for (let j = 0; j < s / 2; j++) {
        const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)],
          nb = this.n.length;
        (this as any).quad(...q.map(Q), col);
        [0, 1, 2, 0, 2, 3].forEach((v, k) => {
          for (let e = 0; e < 3; e++) this.n[nb + k * 3 + e] = q[v][e];
        });
      }
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(),
      A = (k, a, n) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n));
    A('position', this.p, 3);
    A('normal', this.n, 3);
    A('color', this.c, 3);
    A('uv', this.u, 2);
    return g;
  }
  get empty() {
    return !this.p.length;
  }
}
export const MAT: Record<'lit' | 'metal' | 'glow', any> = {
  lit: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.04 }),
  metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.55 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
};
export function mesh(b: Builder, mat: THREE.Material = MAT.lit, sh = true) {
  const m = new THREE.Mesh(b.geo(), mat);
  m.castShadow = sh;
  m.receiveShadow = sh;
  return m;
}
export function canvas(w, h, fn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  fn(g, w, h);
  return c;
}
export function tex(c: HTMLCanvasElement, o: { near?: number; rep?: number } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (o.near) {
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
  }
  if (o.rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
export const RR = (g, x, y, w, h, r) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
};

// ---- 벽면 패널 아틀라스 (흑백, 정점색으로 물들인다) 8x8칸, 칸당 128px
export const panelTex = () =>
  tex(
    canvas(1024, 1024, g => {
      const r = rng(3);
      g.fillStyle = '#e9e9e9';
      g.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 64; i++) {
        const x = (i % 8) * 128,
          y = (i >> 3) * 128,
          k = i % 16;
        g.save();
        g.beginPath();
        g.rect(x, y, 128, 128);
        g.clip();
        g.translate(x, y);
        const v = (226 + r() * 22) | 0;
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(0, 0, 128, 128);
        const line = (a, b, c, d) => {
          g.fillStyle = 'rgba(0,0,0,.34)';
          g.fillRect(a, b, c, d);
          g.fillStyle = 'rgba(255,255,255,.5)';
          g.fillRect(a + (c < 6 ? c : 0), b + (d < 6 ? d : 0), c < 6 ? 2 : c, d < 6 ? 2 : d);
        };
        const screw = (a, b) => {
          g.fillStyle = 'rgba(0,0,0,.38)';
          g.beginPath();
          g.arc(a, b, 6, 0, 7);
          g.fill();
          g.fillStyle = 'rgba(255,255,255,.55)';
          g.beginPath();
          g.arc(a, b + 1, 4, 0, 7);
          g.fill();
          g.fillStyle = 'rgba(0,0,0,.6)';
          g.fillRect(a - 4, b, 8, 2);
        };
        if (k < 6) {
          if (r() < 0.6) line(0, 0, 128, 4);
          if (r() < 0.6) line(0, 0, 4, 128);
        } else if (k < 9) {
          line(0, 0, 128, 4);
          line(0, 0, 4, 128);
          screw(16, 18);
          screw(112, 18);
          screw(16, 112);
          screw(112, 112);
        } else if (k === 9 || k === 10) {
          for (let j = 0; j < 6; j++) {
            g.fillStyle = 'rgba(0,0,0,.5)';
            RR(g, 14, 18 + j * 16, 100, 8, 4);
            g.fill();
            g.fillStyle = 'rgba(255,255,255,.6)';
            g.fillRect(16, 26 + j * 16, 96, 2);
          }
        } else if (k === 11) {
          line(0, 62, 128, 4);
          line(62, 66, 4, 62);
        } else if (k === 12) {
          g.fillStyle = 'rgba(0,0,0,.12)';
          RR(g, 12, 12, 104, 104, 12);
          g.fill();
          g.strokeStyle = 'rgba(255,255,255,.5)';
          g.lineWidth = 2;
          g.stroke();
        } else if (k === 13) {
          for (let a = 0; a < 4; a++)
            for (let b = 0; b < 4; b++) {
              g.fillStyle = 'rgba(0,0,0,.42)';
              g.beginPath();
              g.arc(28 + a * 24, 28 + b * 24, 6, 0, 7);
              g.fill();
            }
        } else line(0, 40, 128, 3);
        for (let j = 0; j < 14; j++) {
          g.fillStyle = `rgba(${r() > 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.06})`;
          g.fillRect(r() * 128, r() * 128, r() * 50, 1 + r() * 2);
        }
        g.restore();
      }
    }),
  );
// ---- 장식 아틀라스: 이름 -> [x,y,w,h] (칸 단위, 16x8), 발광 맵 따로
export const DECAL = {
  buttons: [0, 0, 2, 1],
  vu: [2, 0, 2, 1],
  slot: [4, 0, 3, 2],
  knobs: [7, 0, 2, 1],
  label: [9, 0, 2, 1],
  stripes: [11, 0, 4, 1],
  wave: [0, 1, 2, 2],
  reel: [2, 1, 2, 2],
  keys: [7, 1, 3, 1],
  type1: [10, 1, 3, 1],
  type2: [10, 2, 3, 1],
  type4: [10, 3, 3, 1],
  type3: [13, 3, 3, 1],
  type5: [9, 6, 3, 1],
  zero: [9, 7, 3, 1],
  rack: [12, 6, 2, 2],
  cargo: [4, 6, 3, 2],
  tapes: [4, 2, 3, 2],
  ports: [7, 2, 2, 2],
  lamp: [0, 3, 1, 1],
  warn: [1, 3, 1, 1],
  bars: [13, 1, 2, 2],
  arrow: [2, 3, 2, 1],
  crate: [0, 4, 2, 2],
  tnt: [2, 4, 2, 2],
  speaker: [4, 4, 2, 2],
  cassette: [6, 4, 3, 2],
  cassette2: [9, 4, 3, 2],
  cassette3: [12, 4, 3, 2],
  bigvu: [0, 6, 4, 2],
  bigreel: [7, 6, 2, 2],
};
export function decalTex() {
  const E = document.createElement('canvas');
  E.width = 2048;
  E.height = 1024;
  const e = E.getContext('2d');
  e.fillStyle = '#000';
  e.fillRect(0, 0, 2048, 1024);
  const D = canvas(2048, 1024, g => {
    const at = (n, fn) => {
      const [x, y, w, h] = DECAL[n];
      for (const q of [g, e]) {
        q.save();
        q.beginPath();
        q.rect(x * 128, y * 128, w * 128, h * 128);
        q.clip();
        q.translate(x * 128, y * 128);
      }
      fn(w * 128, h * 128);
      g.restore();
      e.restore();
    };
    const box = (x, y, w, h, r, c) => {
        g.fillStyle = c;
        RR(g, x, y, w, h, r);
        g.fill();
      },
      lit = (x, y, w, h, r, c) => {
        box(x, y, w, h, r, c);
        e.globalAlpha = w > 100 ? 0.16 : 0.75;
        e.fillStyle = c;
        RR(e, x, y, w, h, r);
        e.fill();
        e.globalAlpha = 1;
      };
    const plate = (w, h, c = '#3a2b27') => {
      g.fillStyle = c;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,.22)';
      g.lineWidth = 4;
      g.strokeRect(4, 4, w - 8, h - 8);
    };
    const txt = (s, x, y, z, c, q = g, al = 'center') => {
      q.fillStyle = c;
      q.font = `${z}px Michroma, sans-serif`;
      q.textAlign = al;
      q.textBaseline = 'middle';
      q.fillText(s, x, y);
    };
    const R2 = rng(12);
    at('buttons', (w, h) => {
      plate(w, h);
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 7; i++) {
          const c = ['#e2622b', '#e7ab3c', '#efe0c0', '#2a9d95'][(R2() * 4) | 0];
          (R2() > 0.55 ? lit : box)(18 + i * 32, 18 + j * 32, 24, 22, 5, c);
        }
    });
    at('vu', (w, h) => {
      plate(w, h, '#241a18');
      lit(14, 14, 228, 100, 10, '#f6dfa0');
      g.strokeStyle = '#3a2620';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(128, 150, 96, -2.3, -0.85);
      g.stroke();
      g.strokeStyle = '#d3352a';
      g.lineWidth = 8;
      g.beginPath();
      g.arc(128, 150, 96, -1.2, -0.85);
      g.stroke();
      g.strokeStyle = '#1c1210';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(128, 150);
      g.lineTo(168, 50);
      g.stroke();
      txt('VU', 128, 88, 18, '#3a2620');
    });
    at('slot', (w, h) => {
      plate(w, h, '#4b3a33');
      box(34, 34, 316, 150, 14, '#150e0d');
      box(56, 52, 272, 114, 10, '#e8dcc0');
      box(56, 78, 272, 20, 0, '#e2622b');
      box(56, 98, 272, 12, 0, '#e7ab3c');
      for (const x of [130, 254]) {
        box(x - 24, 92, 48, 48, 24, '#231714');
        g.fillStyle = '#e8dcc0';
        for (let i = 0; i < 6; i++) {
          g.save();
          g.translate(x, 116);
          g.rotate((i * Math.PI) / 3);
          g.fillRect(-3, -18, 6, 9);
          g.restore();
        }
      }
      for (let i = 0; i < 6; i++) (i === 2 ? lit : box)(40 + i * 52, 200, 44, 34, 5, i === 2 ? '#ff8a3c' : '#cbb68f');
    });
    at('knobs', (w, h) => {
      plate(w, h, '#51403a');
      for (let i = 0; i < 4; i++) {
        const x = 38 + i * 60;
        box(x - 22, 40, 44, 44, 22, '#1d1412');
        box(x - 17, 43, 34, 34, 17, '#cfb98f');
        g.save();
        g.translate(x, 60);
        g.rotate(i * 0.9 - 1);
        g.fillStyle = '#e2622b';
        g.fillRect(-2, -17, 4, 14);
        g.restore();
        lit(x - 4, 98, 8, 8, 4, i % 2 ? '#ffb23c' : '#ff4a36');
      }
    });
    at('label', (w, h) => {
      g.fillStyle = '#e8dcc0';
      g.fillRect(0, 0, w, h);
      box(0, 0, w, 18, 0, '#e2622b');
      box(0, 18, w, 12, 0, '#e7ab3c');
      box(0, 30, w, 12, 0, '#2a9d95');
      txt('C-90', 128, 82, 44, '#2a1a17');
    });
    at('stripes', (w, h) => {
      g.fillStyle = '#e7ab3c';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#241816';
      for (let i = -2; i < 12; i++) {
        g.beginPath();
        g.moveTo(i * 64, h);
        g.lineTo(i * 64 + 32, h);
        g.lineTo(i * 64 + 32 + h, 0);
        g.lineTo(i * 64 + h, 0);
        g.fill();
      }
    });
    at('wave', (w, h) => {
      plate(w, h, '#3a2b27');
      box(18, 18, 220, 180, 22, '#0c1a14');
      for (const q of [g, e]) {
        q.strokeStyle = '#6dffb0';
        q.lineWidth = 5;
        q.beginPath();
        for (let i = 0; i <= 200; i += 4) {
          const y = 108 + Math.sin(i * 0.09) * 44 * Math.sin((i / 200) * 3.14);
          i ? q.lineTo(28 + i, y) : q.moveTo(28, y);
        }
        q.stroke();
        q.strokeStyle = 'rgba(109,255,176,.22)';
        q.lineWidth = 2;
        for (let i = 1; i < 6; i++) {
          q.beginPath();
          q.moveTo(24, 18 + i * 30);
          q.lineTo(232, 18 + i * 30);
          q.stroke();
        }
      }
      for (let i = 0; i < 5; i++) box(24 + i * 44, 214, 30, 22, 5, '#cbb68f');
    });
    const reel = (x, y, r, c = '#d9c7a0') => {
      g.fillStyle = '#5b2d1c';
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      g.strokeStyle = 'rgba(0,0,0,.25)';
      for (let i = 0.5; i < 1; i += 0.08) {
        g.beginPath();
        g.arc(x, y, r * i, 0, 7);
        g.stroke();
      }
      g.strokeStyle = c;
      g.lineWidth = r * 0.1;
      g.beginPath();
      g.arc(x, y, r * 0.95, 0, 7);
      g.stroke();
      for (let i = 0; i < 3; i++) {
        g.save();
        g.translate(x, y);
        g.rotate(i * 2.094);
        g.fillStyle = c;
        g.fillRect(-r * 0.13, -r * 0.95, r * 0.26, r * 0.8);
        g.restore();
      }
      g.fillStyle = c;
      g.beginPath();
      g.arc(x, y, r * 0.36, 0, 7);
      g.fill();
      g.fillStyle = '#231714';
      g.beginPath();
      g.arc(x, y, r * 0.14, 0, 7);
      g.fill();
    };
    at('reel', (w, h) => {
      plate(w, h, '#463630');
      reel(128, 128, 104);
    });
    at('bigreel', () => {
      g.clearRect(0, 0, 256, 256);
      reel(128, 128, 126, '#efe0c0');
    });
    at('keys', (w, h) => {
      plate(w, h, '#6b5a4a');
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 11; i++) box(16 + i * 32 + j * 5, 20 + j * 30, 26, 24, 4, i === 10 ? '#e2622b' : '#e8dcc0');
    });
    [
      ['type1', 'TYPE I', '#e2622b'],
      ['type2', 'TYPE II', '#159a92'],
      ['type4', 'TYPE IV', '#d3352a'],
      ['type3', 'REEL', '#b08d1c'],
      ['type5', 'OPEN REEL', '#6a55c8'],
    ].forEach(([n, s, c]) =>
      at(n, (w, h) => {
        g.fillStyle = c;
        g.fillRect(0, 0, w, h);
        g.fillStyle = 'rgba(255,240,210,.9)';
        g.fillRect(0, 12, w, 6);
        g.fillRect(0, h - 18, w, 6);
        txt(s, w / 2, h / 2 + 2, 46, '#fff0d2');
      }),
    );
    at('tapes', (w, h) => {
      g.fillStyle = '#1d1310';
      g.fillRect(0, 0, w, h);
      for (let j = 0; j < 2; j++)
        for (let x = 8; x < w - 20;) {
          const q = 16 + R2() * 14;
          box(x, 10 + j * 124, q, 112, 2, ['#e2622b', '#e7ab3c', '#2a9d95', '#e8dcc0', '#8c3a2b', '#45605e'][(R2() * 6) | 0]);
          g.fillStyle = 'rgba(255,255,255,.75)';
          g.fillRect(x + 3, 26 + j * 124, q - 6, 34);
          x += q + 3;
        }
    });
    at('ports', (w, h) => {
      plate(w, h, '#3c3230');
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) {
          box(24 + i * 56, 24 + j * 56, 40, 40, 20, '#120b0a');
          box(34 + i * 56, 34 + j * 56, 20, 20, 10, R2() > 0.6 ? '#e2622b' : '#7d6a5a');
        }
    });
    at('lamp', (w, h) => {
      plate(w, h);
      lit(34, 34, 60, 60, 30, '#ffb23c');
    });
    at('warn', (w, h) => {
      g.fillStyle = '#e7ab3c';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#241816';
      g.beginPath();
      g.moveTo(64, 18);
      g.lineTo(112, 106);
      g.lineTo(16, 106);
      g.fill();
      g.fillStyle = '#e7ab3c';
      g.fillRect(58, 48, 12, 32);
      g.fillRect(58, 88, 12, 10);
    });
    at('bars', (w, h) => {
      plate(w, h, '#241a18');
      for (let i = 0; i < 8; i++) {
        const n = (3 + R2() * 8) | 0;
        for (let j = 0; j < 11; j++)
          (j < n ? lit : box)(
            20 + i * 28,
            222 - j * 19,
            21,
            13,
            2,
            j < n ? (j > 8 ? '#ff4a36' : j > 5 ? '#ffb23c' : '#6dffb0') : '#3a2b27',
          );
      }
    });
    at('arrow', (w, h) => {
      g.fillStyle = '#e8dcc0';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#e2622b';
      for (const x of [40, 130]) {
        g.beginPath();
        g.moveTo(x, 20);
        g.lineTo(x + 80, 64);
        g.lineTo(x, 108);
        g.fill();
      }
    });
    at('crate', (w, h) => {
      g.fillStyle = '#e6d6b2';
      g.fillRect(0, 0, w, h);
      box(16, 16, 224, 224, 16, '#cbb48a');
      box(30, 34, 196, 140, 10, '#fff4da');
      box(30, 60, 196, 26, 0, '#e2622b');
      box(30, 86, 196, 14, 0, '#e7ab3c');
      box(30, 100, 196, 14, 0, '#2a9d95');
      for (const x of [90, 166]) {
        box(x - 20, 118, 40, 40, 20, '#2a1a17');
        box(x - 8, 130, 16, 16, 8, '#fff4da');
      }
      txt('60', 58, 48, 15, '#2a1a17');
      box(70, 190, 116, 34, 6, '#8d7350');
    });
    at('tnt', (w, h) => {
      g.fillStyle = '#b32c22';
      g.fillRect(0, 0, w, h);
      box(0, 0, w, 40, 0, '#2a1a17');
      box(0, 216, w, 40, 0, '#2a1a17');
      g.fillStyle = '#ffd24a';
      e.fillStyle = '#ff9a2a';
      for (const q of [g, e]) {
        q.beginPath();
        q.moveTo(146, 54);
        q.lineTo(78, 140);
        q.lineTo(120, 140);
        q.lineTo(104, 204);
        q.lineTo(178, 112);
        q.lineTo(134, 112);
        q.fill();
      }
      txt('+', 30, 20, 26, '#ffd24a');
      txt('-', 226, 236, 26, '#ffd24a');
    });
    at('speaker', (w, h) => {
      g.fillStyle = '#23504f';
      g.fillRect(0, 0, w, h);
      box(10, 10, 236, 236, 20, '#2f6a67');
      for (const [r, c] of [
        [104, '#122a2a'],
        [92, '#1f4746'],
        [70, '#17383a'],
        [34, '#3fe0cf'],
      ]) {
        g.fillStyle = c;
        g.beginPath();
        g.arc(128, 128, r, 0, 7);
        g.fill();
      }
      e.fillStyle = '#1d8a80';
      e.beginPath();
      e.arc(128, 128, 34, 0, 7);
      e.fill();
    });
    [
      ['cassette', '#efe3c6', '#e2622b', '#e7ab3c', '#2a9d95'],
      ['cassette2', '#26363a', '#3fe0cf', '#159a92', '#e8dcc0'],
      ['cassette3', '#33201f', '#ff4a36', '#ffb23c', '#e8dcc0'],
    ].forEach(([n, a, b, c, d]) =>
      at(n, (w, h) => {
        g.fillStyle = a;
        g.fillRect(0, 0, w, h);
        box(28, 22, 328, 170, 12, '#fff4da');
        box(28, 62, 328, 36, 0, b);
        box(28, 98, 328, 20, 0, c);
        box(28, 118, 328, 14, 0, d);
        g.fillStyle = 'rgba(40,20,15,.35)';
        g.fillRect(48, 40, 210, 4);
        txt('C-90', 318, 42, 20, '#2a1a17');
        box(104, 104, 176, 56, 28, '#1c1210');
        for (const x of [136, 248]) {
          box(x - 20, 112, 40, 40, 20, '#fff4da');
          box(x - 10, 122, 20, 20, 10, '#1c1210');
        }
        g.fillStyle = 'rgba(0,0,0,.25)';
        g.beginPath();
        g.moveTo(84, 256);
        g.lineTo(100, 206);
        g.lineTo(284, 206);
        g.lineTo(300, 256);
        g.fill();
      }),
    );
    at('zero', (w, h) => {
      box(0, 0, w, h, 0, '#04141a');
      for (const q of [g, e]) txt('0 0 0 0 0', w / 2, h / 2 + 3, 44, q === g ? '#35e6ff' : '#1c97aa', q);
    });
    at('rack', (w, h) => {
      box(0, 0, w, h, 0, '#0a1f28');
      for (let j = 0; j < 8; j++) {
        box(8, 6 + j * 31, w - 16, 26, 3, '#17404c');
        for (let i = 0; i < 9; i++)
          (R2() > 0.5 ? lit : box)(18 + i * 15, 15 + j * 31, 9, 7, 2, R2() > 0.85 ? '#ff8a3c' : R2() > 0.4 ? '#35e6ff' : '#0a1f28');
        box(170, 12 + j * 31, 66, 13, 3, '#0a1f28');
      }
    });
    at('cargo', (w, h) => {
      g.fillStyle = '#e8dcc0';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) box(i * 24 + 4, 14, 14, h - 28, 4, 'rgba(60,30,15,.16)');
      box(40, 60, 304, 136, 10, '#fff4da');
      box(40, 60, 304, 30, 0, '#e2622b');
      txt('60 MIN', w / 2, 124, 34, '#2a1a17');
      txt('HANDLE BY HAND', w / 2, 168, 20, '#8c3a2b');
    });
    at('bigvu', (w, h) => {
      plate(w, h, '#1c1210');
      for (let i = 0; i < 16; i++) {
        const n = (2 + Math.abs(Math.sin(i * 0.7)) * 8) | 0;
        for (let j = 0; j < 10; j++)
          (j < n ? lit : box)(20 + i * 30, 220 - j * 21, 24, 15, 2, j < n ? (j > 7 ? '#ff4a36' : '#ffb23c') : '#33211d');
      }
    });
  });
  const m = tex(D),
    em = tex(E);
  return {
    map: m,
    emissiveMap: em,
    uv: n => {
      const [x, y, w, h] = DECAL[n],
        q = 0.002;
      return [x / 16 + q / 2, 1 - (y + h) / 8 + q, (x + w) / 16 - q / 2, 1 - y / 8 - q];
    },
  };
}
// ---- 움직이는 CRT 화면 4종
export function screens() {
  const S = [0, 1, 2, 3].map(i => {
    const c = document.createElement('canvas');
    c.width = 192;
    c.height = 144;
    const t = tex(c);
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    return { c, g: c.getContext('2d'), t, m: new THREE.MeshBasicMaterial({ map: t }) };
  });
  let k = 0;
  const L = ['SIG 0.92', 'TAPE OK', 'HEAD CLN', 'ERASE ??', 'NULL>', 'C-90 LINK', 'BIAS 104', 'REC ----', 'PLAY ...'];
  const up = t => {
    const i = k++ % 4,
      { g, t: T } = S[i],
      col = ['#6dffb0', '#ffb23c', '#ff8a3c', '#7fe6ff'][i];
    g.fillStyle = ['#06130d', '#160c03', '#170904', '#04121a'][i];
    g.fillRect(0, 0, 192, 144);
    g.strokeStyle = g.fillStyle = col;
    g.lineWidth = 3;
    if (i === 0) {
      g.beginPath();
      for (let x = 0; x < 192; x += 3) {
        const y = 72 + Math.sin(x * 0.07 + t * 6) * 30 * Math.sin(x * 0.02 + t) + Math.sin(x * 0.3 + t * 20) * 5;
        x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    }
    if (i === 1)
      for (let x = 0; x < 12; x++) {
        const n = (2 + Math.abs(Math.sin(t * 3 + x * 1.3) * Math.cos(t * 1.7 + x)) * 9) | 0;
        for (let j = 0; j < n; j++) g.fillRect(8 + x * 15, 128 - j * 12, 11, 8);
      }
    if (i === 2) {
      g.font = '15px Michroma, monospace';
      for (let j = 0; j < 7; j++) g.fillText(L[(j + Math.floor(t * 2)) % L.length], 10, 22 + j * 19);
    }
    if (i === 3) {
      g.beginPath();
      g.arc(96, 72, 56, 0, 7);
      g.moveTo(130, 72);
      g.arc(96, 72, 34, 0, 7);
      g.moveTo(96, 72);
      g.lineTo(96 + Math.cos(t * 2) * 56, 72 + Math.sin(t * 2) * 56);
      g.stroke();
      for (let j = 0; j < 5; j++) g.fillRect(96 + Math.cos(j * 2.3) * 40, 72 + Math.sin(j * 1.7) * 40, 5, 5);
    }
    g.fillStyle = 'rgba(0,0,0,.28)';
    for (let y = 0; y < 144; y += 4) g.fillRect(0, y, 192, 2);
    T.needsUpdate = true;
  };
  for (let i = 0; i < 4; i++) up(1);
  return { S, up };
}
