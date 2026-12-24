import type { MiniDef } from './rules.ts';

const SEQ = [
  ['pan', 'merge', 'swap', 'merge', 'orbs'],
  ['swap', 'pan', 'merge', 'orbs', 'swap', 'merge'],
];
export const LANES = 6;
/**
 * 왼쪽 채널과 오른쪽 채널. 바닥의 초록 불이 켜진 순서를 외워 두었다가, 같은 순서로 그 자리에 선다.
 * 둘이 가운데서 겹치면 서로를 지워 힘을 잃는다.
 */
export const stereo: MiniDef = {
  zone: 'antenna',
  hp: 24,
  cry: '“왼쪽을 들어.” “아니, 오른쪽을.”',
  text: {
    name: '스테레오 L/R',
    def: '둘로 갈라진 한 목소리',
    weak: ['spin', 'jump'],
    desc: '초록 불이 켜진 순서대로 그 자리만 조용하다. 외웠다가 그대로 따라 선다. 둘이 겹쳐 회색이 되면 때린다.',
    more: '왼쪽에는 엄마가, 오른쪽에는 아이가 녹음되어 있었다. 둘을 함께 틀어야 대화가 됐다.',
    need: 1,
  },
  pose: () => ({ l: { x: -1.1, y: 0 }, r: { x: 1.1, y: 0.4 } }),
  init(e, L, R, F) {
    Object.assign(e, { l: { x: L + 5, y: F + 7 }, r: { x: R - 5, y: F + 7 }, x: (L + R) / 2, y: F + 6, order: [], lamp: -1, blast: -1 });
  },
  step({ sim, e, dt, ghost, L, R, F, ph, go, next }) {
    const p = sim.p,
      sp = ph ? 1.2 : 1,
      mid = (L + R) / 2,
      { l, r } = e,
      fly = (q: typeof l, x: number, y: number, v = 7) => {
        q.x += (x - q.x) * Math.min(1, v * dt);
        q.y += (y - q.y) * Math.min(1, v * dt);
      };
    let open = false,
      harm = true;
    e.lamp = e.blast = -1;
    e.grey = 0;
    switch (e.mode) {
      case 'idle':
        harm = false;
        fly(l, L + 5, F + 7 + Math.sin(sim.t * 2) * 0.4, 5);
        fly(r, R - 5, F + 7 - Math.sin(sim.t * 2) * 0.4, 5);
        if (e.mt > 0.6) next(SEQ);
        break;
      case 'pan': {
        const n = 3 + ph,
          show = 0.5,
          gap = 0.5,
          beat = 0.86 / (ph ? 1.08 : 1),
          w = (R - L) / LANES;
        fly(l, L + 2, F + 9);
        fly(r, R - 2, F + 9);
        if (!e.k2) {
          // 처음은 데키 옆자리, 그다음은 한 칸씩. 달리면 늦지 않는다
          e.k2 = 1;
          let q = Math.max(0, Math.min(LANES - 1, Math.floor((p.x - L) / w)));
          e.order = Array.from({ length: n }, (_, i) => {
            const d = Math.sin(sim.t * 7.3 + i * 2.1) > 0 ? 1 : -1;
            q = q + d < 0 || q + d >= LANES ? q - d : q + d;
            return q;
          });
        }
        const u = e.mt - n * show - gap;
        if (e.mt < n * show) {
          const i = Math.floor(e.mt / show);
          if (e.mt % show < show * 0.78) e.lamp = e.order[i];
          if (e.lastI !== i) {
            e.lastI = i;
            sim.ev('note', { n: e.order[i] });
          }
        } else if (u >= 0) {
          const i = Math.floor(u / beat),
            f = u - i * beat;
          if (i >= n) {
            e.lastI = -1;
            go('idle');
            break;
          }
          e.warn = f < beat - 0.24;
          if (f >= beat - 0.24) {
            e.blast = e.order[i];
            if (e.lastI !== 100 + i) {
              e.lastI = 100 + i;
              sim.ev('blast', { n: e.order[i] });
            }
            const at = Math.floor((p.x - L) / w);
            if (!ghost && at !== e.order[i]) sim.hurt(p.x - p.face);
          }
        }
        break;
      }
      case 'swap': {
        // 하나는 낮게, 하나는 높게 가로지른다. 되돌아올 때는 높이가 바뀐다
        const w = 0.75 / sp,
          low = F + 0.15,
          high = F + 4.3,
          back = e.k2 % 2;
        if (e.mt < w) {
          fly(l, back ? R - 1.2 : L + 1.2, back ? high : low, 14);
          fly(r, back ? L + 1.2 : R - 1.2, back ? low : high, 14);
          e.warn = 1;
        } else {
          const d = back ? -1 : 1;
          l.x += d * 21 * sp * dt;
          r.x -= d * 21 * sp * dt;
          if ((d > 0 ? l.x > R - 1.2 : l.x < L + 1.2) || (d > 0 ? r.x < L + 1.2 : r.x > R - 1.2)) {
            e.k2++;
            e.mt = 0;
            if (e.k2 > 1 + ph) go('idle');
          }
        }
        break;
      }
      case 'orbs':
        fly(l, L + 4, F + 6);
        fly(r, R - 4, F + 6);
        if (e.k2 < 6 + ph * 2 && e.mt > 0.4 + e.k2 * 0.3) {
          const q = e.k2++ % 2 ? r : l,
            d = Math.hypot(p.x - q.x, p.y + 0.6 - q.y) || 1;
          sim.shoot(q.x, q.y, ((p.x - q.x) / d) * 10, ((p.y + 0.6 - q.y) / d) * 10);
        }
        if (e.mt > 3) go('idle');
        break;
      case 'merge': {
        const w = 0.8;
        harm = false;
        fly(l, mid - (e.mt < w ? 5 * (1 - e.mt / w) : 0), F + 0.6, 9);
        fly(r, mid + (e.mt < w ? 5 * (1 - e.mt / w) : 0), F + 0.6, 9);
        if (e.mt > w + 0.3) {
          if (!e.k2) {
            e.k2 = 1;
            sim.ev('cancelOut', { x: mid, y: F + 1.4 });
          }
          open = true;
          harm = false;
          e.grey = 1;
        }
        if (e.mt > w + 0.3 + (ph ? 1.9 : 2.4)) go('idle');
        break;
      }
    }
    e.x = (l.x + r.x) / 2;
    e.y = (l.y + r.y) / 2;
    return [l, r].map(q => ({ x: q.x - 0.85, y: q.y, w: 1.7, h: 1.6, open, harm }));
  },
};
