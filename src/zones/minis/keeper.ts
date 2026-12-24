import type { MiniDef, Part } from './rules.ts';
import { clamp, hit } from '../../engine/physics.ts';

const SEQ = [
  ['hop', 'spit', 'sink', 'hop', 'sink'],
  ['sink', 'spit', 'hop', 'sink', 'sink', 'spit'],
];
/**
 * 눌어붙은 사서. 바닥으로 스며들어 거품으로 쫓아온다. 거품이 멈춘 자리에서 솟고, 그 직후 가슴의 테이프가 드러난다.
 */
export const keeper: MiniDef = {
  zone: 'wet',
  hp: 20,
  cry: '“정숙. 책은, 붙어, 있어야…”',
  text: {
    name: '눌어붙은 사서',
    def: '테이프 더미와 한 몸이 된 보관고 관리 로봇',
    weak: ['spin', 'jump'],
    desc: '스며들면 거품이 따라온다. 거품이 멈추는 순간 비켜서면 솟은 뒤의 빈틈이 온다. 뱉은 덩어리는 스핀으로 지운다.',
    more: '대출 카드가 남아 있었다. 마지막 칸, “데키 앞으로 맡긴 테이프. 꼭 직접 건넬 것.”',
    need: 1,
  },
  pose: () => ({ x: 0, heart: 1 }),
  init(e, _L, R, F) {
    Object.assign(e, { x: R - 6, y: F, vy: 0, vx: 0, h2: 1, open2: 0 });
  },
  shut(e) {
    e.vy = 0;
  },
  step({ sim, e, dt, ghost, spin, body, L, R, F, ph, go, next, touch }) {
    const p = sim.p,
      sp = ph ? 1.25 : 1;
    let open = false,
      harm = true,
      box: Part = { x: e.x - 1.3, y: e.y, w: 2.6, h: 2.2 };
    e.heart = 0;
    e.bub = 0;
    switch (e.mode) {
      case 'idle':
        harm = e.mt > 0.62;
        e.y = Math.max(F, e.y - 20 * dt);
        e.h2 += (1 - e.h2) * Math.min(1, 10 * dt);
        if (e.mt > 0.65 / sp) next(SEQ);
        break;
      case 'hop':
        if (e.vy === 0) {
          e.h2 = 1 - Math.min(0.4, e.mt * 0.9);
          if (e.mt > 0.48 / sp) {
            e.vy = 20;
            e.vx = clamp((p.x - e.x) / 0.7, -15, 15);
            e.h2 = 1.2;
          }
        } else {
          e.vy -= 56 * dt;
          e.x = clamp(e.x + e.vx * dt, L + 1.6, R - 1.6);
          e.y += e.vy * dt;
          if (e.y <= F) {
            e.y = F;
            e.vy = e.mt = 0;
            sim.ev('splat', { x: e.x, y: F });
            if (++e.k2 > 2 + ph) go('idle');
          }
        }
        break;
      case 'spit':
        if (e.k2 < 4 + ph * 2 && e.mt > 0.5 + e.k2 * 0.22) {
          const i = e.k2++,
            T = 1.05,
            tx = clamp(p.x + (i - 2) * 3.1, L + 1, R - 1);
          e.globs.push({ x: e.x, y: e.y + 2.2, vx: (tx - e.x) / T, vy: 30 * T * 0.5 - 2.2 / T, tx, t: T });
          sim.ev('ooze', { x: e.x, y: e.y });
        }
        if (e.mt > 2.2 + ph * 0.4) go('idle');
        break;
      case 'sink': {
        const down = 0.5,
          chase = 1.15 / sp,
          lock = 0.38;
        if (e.mt < down) e.h2 = Math.max(0, 1 - e.mt / down);
        else if (e.mt < down + chase) {
          e.h2 = 0;
          e.bub = 1;
          e.x += clamp(p.x - e.x, -1, 1) * 13 * sp * dt;
          e.x = clamp(e.x, L + 1.6, R - 1.6);
        } else if (e.mt < down + chase + lock) e.bub = 2;
        else if (!e.k2) {
          e.k2 = 1;
          e.h2 = 1.9;
          sim.ev('slam', { x: e.x, y: F });
        } else {
          const u = e.mt - down - chase - lock;
          e.h2 = u < 0.3 ? 1.9 : e.h2 + (0.85 - e.h2) * Math.min(1, 9 * dt);
          if (u > 0.3) {
            open = true;
            harm = false;
            e.heart = 1;
          }
          if (u > (ph ? 1.45 : 1.75)) go('idle');
        }
        if (e.h2 < 0.3) box = { x: 0, y: -99, w: 0, h: 0 };
        break;
      }
    }
    e.globs = e.globs.filter((g: { x: number; y: number; vx: number; vy: number; t: number }) => {
      g.vy -= 30 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      const b = { x: g.x - 0.35, y: g.y - 0.35, w: 0.7, h: 0.7 };
      if (spin && hit(spin, b)) {
        sim.ev('pop', { x: g.x, y: g.y });
        return false;
      }
      if (!ghost && hit(b, body)) touch(b);
      if (g.y > F + 0.2) return true;
      sim.ev('splat', { x: g.x, y: F });
      return false;
    });
    if (box.w) {
      box.h = 2.2 * e.h2;
      box.open = open;
      box.harm = harm;
    }
    return [box];
  },
};
