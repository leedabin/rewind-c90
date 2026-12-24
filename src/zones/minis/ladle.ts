import type { MiniDef } from './rules.ts';
import { clamp, hit } from '../../engine/physics.ts';

const SEQ = [
  ['pour', 'swing', 'pour', 'dunk'],
  ['pour', 'dunk', 'pour', 'swing', 'dunk'],
];
/** 쇳물이 식어 찰 수 있게 되는 시각과 사라지는 시각 */
export const COLD = 2.4;
export const GONE = 6.4;
/**
 * 쇳물 국자. 부은 쇳물은 뜨겁고, 식으면 덩어리가 된다. 식은 덩어리를 차올리면 매달린 몸이 기운다.
 * 어디에 붓게 하느냐가 곧 다음에 찰 자리를 정한다.
 */
export const ladle: MiniDef = {
  zone: 'core',
  hp: 26,
  cry: '“녹이면 전부 같아진다.”',
  text: {
    name: '국자 천오백도',
    def: '테이프의 쇳가루를 녹여 모으는 도가니',
    weak: ['spin', 'jump'],
    desc: '갓 부은 쇳물은 건드리지 않는다. 검게 식으면 차올릴 수 있다. 맞은 국자는 내려앉아 속을 드러낸다.',
    more: '바닥에 눌어붙은 것을 긁어 내자 글자가 나왔다. TYPE IV. 가장 좋은 테이프를 만들던 국자였다.',
    need: 1,
  },
  // 천장 가까이 올려 쇠사슬을 짧게 한다
  pose: e => ({ y: e.room.y + 28.5 }),
  init(e, L, R, F) {
    Object.assign(e, { x: (L + R) / 2, y: F + 7.5, tilt: 0, pools: [], shot: null, stream: null, open: 0 });
  },
  step({ sim, e, dt, ghost, spin, body, L, R, F, ph, go, next, touch }) {
    const p = sim.p,
      sp = ph ? 1.22 : 1,
      top = F + 7.5,
      fly = (x: number, y: number, v: number) => {
        e.x += clamp(x - e.x, -v * dt, v * dt);
        e.y += clamp(y - e.y, -v * dt, v * dt);
      };
    let open = false,
      harm = true;
    e.stream = null;
    e.tilt += (0 - e.tilt) * Math.min(1, 6 * dt);
    switch (e.mode) {
      case 'idle':
        harm = false;
        fly(clamp(p.x, L + 2, R - 2), top, 8);
        if (e.mt > 0.6 / sp) next(SEQ);
        break;
      case 'pour': {
        // 데키 위로 따라와 세 번 붓는다
        const T = 1.05 / sp,
          i = Math.floor(e.mt / T),
          u = e.mt - i * T,
          n = 3 + ph;
        harm = false;
        if (i >= n) {
          go('idle');
          break;
        }
        if (u < T * 0.5) fly(clamp(p.x, L + 1.6, R - 1.6), top, 17);
        else {
          e.tilt = 1; // 먼저 기울고, 그다음에 쏟아진다
          if (u > T * 0.68) {
            e.stream = e.x;
            touch({ x: e.x - 0.5, y: F, w: 1, h: top - F });
          }
          if (e.k2 <= i && u > T * 0.76) {
            e.k2 = i + 1;
            e.pools.push({ x: e.x, t: 0 });
            sim.ev('splat', { x: e.x, y: F });
          }
        }
        break;
      }
      case 'swing': {
        // 사슬에 매달려 바닥을 스치며 두 번 흔들린다
        const w = 0.9 / sp,
          mid = (L + R) / 2,
          span = (R - L) / 2 - 1.6;
        if (!e.k2) {
          e.side = p.x > mid ? -1 : 1;
          e.k2 = 1;
        }
        const u = Math.max(0, e.mt - w) * 1.35 * sp,
          a = Math.cos(u) * -e.side;
        if (e.mt < w) fly(mid - e.side * span, F + 6, 20);
        else {
          e.x = mid + a * span;
          e.y = F + 0.2 + a * a * 6;
        }
        if (u > Math.PI * (1 + ph)) go('idle');
        break;
      }
      case 'dunk': {
        const w = 0.8 / sp;
        if (e.mt < w) fly(clamp(p.x, L + 1.6, R - 1.6), F + 8.4, e.mt < w - 0.22 ? 15 : 0);
        else if (!e.k2) {
          e.y -= 40 * dt;
          if (e.y <= F) {
            e.y = F;
            e.k2 = 1;
            e.mt = 10;
            sim.ev('slam', { x: e.x, y: F });
            // 튀어나온 쇳물이 양옆에 떨어진다
            for (const s of ph ? [-1, 1] : [e.seq % 2 ? 1 : -1]) e.pools.push({ x: clamp(e.x + s * 4, L + 1.4, R - 1.4), t: 0.4 });
          }
        } else {
          harm = false;
          if (e.mt > 10.5) go('idle');
        }
        break;
      }
      case 'down':
        // 맞고 내려앉았다
        fly(e.x, F, 26);
        open = e.y <= F + 0.05;
        harm = false;
        if (e.mt > (ph ? 2.1 : 2.6)) go('idle');
        break;
    }
    e.open += ((open || e.stun > 0 ? 1 : 0) - e.open) * Math.min(1, 9 * dt);
    for (const q of e.pools) {
      q.t += dt;
      const b = { x: q.x - 1.2, y: F, w: 2.4, h: q.t < COLD ? 0.35 : 0.8 };
      if (q.t < COLD) touch(b);
      else if (spin && hit(spin, b) && !e.shot) {
        q.t = GONE;
        e.shot = { x: q.x, y: F + 0.6 };
        sim.addFlow(8, 'slag');
        sim.ev('kick', { x: q.x, y: F + 0.5 });
      }
    }
    void body;
    void ghost;
    e.pools = e.pools.filter((q: { t: number }) => q.t < GONE);
    if (e.shot) {
      const dx = e.x - e.shot.x,
        dy = e.y + 1 - e.shot.y,
        d = Math.hypot(dx, dy) || 1;
      e.shot.x += (dx / d) * 26 * dt;
      e.shot.y += (dy / d) * 26 * dt;
      if (d < 1.2) {
        e.shot = null;
        sim.ev('clang', { x: e.x, y: e.y + 1 });
        if (e.mode !== 'down') go('down');
        open = false;
      }
    }
    return [{ x: e.x - 1.35, y: e.y, w: 2.7, h: 2.1, open, harm: harm && !open }];
  },
};
