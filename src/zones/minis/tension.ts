import type { MiniDef } from './rules.ts';

const SEQ = [
  ['roll', 'line', 'clash', 'roll', 'hop'],
  ['line', 'clash', 'roll', 'hop', 'clash', 'roll', 'roll'],
];
const S = 1.25; // 릴의 반지름
/**
 * 한 줄의 테이프로 묶인 두 릴. 구르고, 당기고, 부딪친다. 벽이나 서로에게 부딪쳐 어지러운 동안만 때릴 수 있다.
 */
export const tension: MiniDef = {
  zone: 'hub',
  hp: 24,
  cry: '“느슨해지지 마. 끊어지지 마.”',
  text: {
    name: '텐션',
    def: '너무 세게 감긴 한 쌍의 릴',
    weak: ['spin', 'jump'],
    desc: '제자리에서 돌기 시작하면 곧 구른다. 뛰어넘어 벽에 박게 만든다. 기울어진 테이프는 높은 쪽 아래가 안전하다.',
    more: '풀리면 헤어지는 줄 알고 서로를 꽉 감고 있었다. 끊지 않고 풀어 주자 한 줄이 끝까지 이어져 있었다.',
    need: 1,
  },
  pose: e => ({ a: { ...e.a, x: -1.7, y: 1.25 }, b: { ...e.b, x: 1.7, y: 1.6 } }),
  init(e, L, R, F) {
    e.a = { x: L + 8, y: F + 6, vx: 0, vy: 0, dz: 0, rot: 0 };
    e.b = { x: R - 8, y: F + 6, vx: 0, vy: 0, dz: 0, rot: 0 };
    e.x = (L + R) / 2;
    e.y = F + 6;
    e.line = 0;
  },
  shut(e) {
    e.a.dz = e.b.dz = 0;
  },
  step({ sim, e, dt, body, ghost, L, R, F, ph, go, next }) {
    const p = sim.p,
      sp = ph ? 1.25 : 1,
      { a, b } = e,
      lo = L + S,
      hi = R - S,
      fly = (q: typeof a, x: number, y: number, v = 7) => {
        q.x += (x - q.x) * Math.min(1, v * dt);
        q.y += (y - q.y) * Math.min(1, v * dt);
      };
    e.line = 0;
    e.wind = 0;
    for (const q of [a, b]) q.dz = Math.max(0, q.dz - dt);
    switch (e.mode) {
      case 'idle':
        for (const q of [a, b]) if (q.dz <= 0) fly(q, q === a ? lo + 3 : hi - 3, F + 7 + Math.sin(sim.t * 2 + (q === a ? 0 : 2)) * 0.5, 4);
        if (e.mt > 0.7 / sp && a.dz <= 0 && b.dz <= 0) {
          next(SEQ);
          e.who = p.x > (L + R) / 2 ? 0 : 1; // 데키에게서 먼 쪽이 구른다
        }
        break;
      case 'roll': {
        const q = e.who ? b : a,
          o = e.who ? a : b,
          d = e.who ? -1 : 1,
          w = 0.95 / sp;
        if (o.dz <= 0) fly(o, o === a ? lo + 3 : hi - 3, F + 7.5);
        if (e.mt < w) {
          fly(q, e.who ? hi : lo, F + S, 12);
          e.wind = 1;
          q.rot += d * 26 * dt * Math.min(1, e.mt * 2);
        } else if (!e.k2) {
          q.y = F + S;
          q.x += d * 17 * sp * dt;
          q.rot += d * 14 * dt;
          if (q.x > hi || q.x < lo) {
            q.x = Math.max(lo, Math.min(hi, q.x));
            q.dz = ph ? 1.2 : 1.5;
            e.k2 = 1;
            sim.ev('slam', { x: q.x, y: F });
          }
        } else if (q.dz <= 0) go('idle');
        break;
      }
      case 'clash': {
        const w = 1.05 / sp;
        if (e.mt < w) {
          fly(a, lo, F + S, 12);
          fly(b, hi, F + S, 12);
          e.wind = 1;
          a.rot += 26 * dt;
          b.rot -= 26 * dt;
        } else if (!e.k2) {
          for (const [q, d] of [
            [a, 1],
            [b, -1],
          ] as const) {
            q.y = F + S;
            q.x += d * 13.5 * sp * dt;
            q.rot += d * 11 * dt;
          }
          if (b.x - a.x < S * 2.05) {
            e.k2 = 1;
            a.dz = b.dz = ph ? 1.7 : 2.1;
            sim.ev('slam', { x: (a.x + b.x) / 2, y: F + 1 });
          }
        } else if (a.dz <= 0) go('idle');
        break;
      }
      case 'line': {
        // 두 릴이 위아래로 엇갈리며 그 사이의 테이프가 시소처럼 기운다
        const w = 0.9,
          u = Math.max(0, e.mt - w) * (ph ? 0.92 : 0.72),
          k = Math.cos(u * Math.PI) * (e.who ? 1 : -1),
          y = (s: number) => F + 3.1 + s * 2.75;
        fly(a, lo, y(k), e.mt < w ? 9 : 30);
        fly(b, hi, y(-k), e.mt < w ? 9 : 30);
        e.line = e.mt < w ? 0.35 : 1;
        if (e.line === 1 && !ghost) {
          const at = (x: number) => a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x),
            ly = at(p.x);
          if (ly > body.y && ly < body.y + body.h) sim.hurt(p.x - p.face);
        }
        if (u > (ph ? 4 : 3)) go('idle');
        break;
      }
      case 'hop': {
        const q = e.who ? b : a,
          o = e.who ? a : b;
        fly(o, o === a ? lo + 2 : hi - 2, F + 7.5);
        if (e.k2 === 0) {
          fly(q, q.x, F + S, 10);
          e.wind = 1;
          if (e.mt > 0.6) {
            e.k2 = 1;
            q.vy = 21;
            q.vx = (p.x - q.x) / 0.72;
          }
        } else if (e.k2 < 10) {
          q.vy -= 58 * dt;
          q.x = Math.max(lo, Math.min(hi, q.x + q.vx * dt));
          q.y += q.vy * dt;
          q.rot += Math.sign(q.vx) * 12 * dt;
          if (q.y <= F + S) {
            q.y = F + S;
            sim.ev('press', { x: q.x, y: F });
            if (++e.k2 > 3 + ph) {
              e.k2 = 10;
              q.dz = 1.25;
            } else {
              q.vy = 21;
              q.vx = (p.x - q.x) / 0.72;
            }
          }
        } else if (q.dz <= 0) go('idle');
        break;
      }
    }
    e.x = (a.x + b.x) / 2;
    e.y = (a.y + b.y) / 2;
    return [a, b].map(q => ({
      x: q.x - S * 0.88,
      y: q.y - S * 0.95,
      w: S * 1.76,
      h: S * 1.85,
      open: q.dz > 0,
      harm: q.dz <= 0 && e.mode !== 'idle',
    }));
  },
};
