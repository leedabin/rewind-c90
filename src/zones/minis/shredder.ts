import type { MiniDef } from '../../engine/mini.ts';
import { clamp, hit } from '../../engine/physics.ts';

const SEQ = [
  ['mail', 'bite', 'strips', 'mail'],
  ['strips', 'mail', 'bite', 'bite', 'mail'],
];
/**
 * 세단기. 약한 곳은 등에 있고 늘 높이 떠 있다. 날려 보낸 종이비행기를 밟고 뛰어올라야 닿는다.
 */
export const shredder: MiniDef = {
  k: 'shredder',
  zone: 'server',
  hp: 20,
  cry: '“보존 가치 없음. 보존 가치 없음.”',
  text: {
    name: '세단기 가로세로',
    def: '읽지 않은 편지부터 자르는 문서 세단기',
    weak: ['jump', 'spin'],
    desc: '편지를 날릴 때 등의 뚜껑이 열린다. 날아오는 편지를 밟고 높이 뛰면 닿는다.',
    more: '배 속에 공책 한 권이 통째로 끼어 있었다. 비뚤비뚤한 글씨가 너무 진해서 잘리지 않은 모양이다.',
    need: 1,
  },
  init(e, L, R, F) {
    Object.assign(e, { x: (L + R) / 2, y: F + 5.6, mail: [], strips: [], chew: 0, open: 0 });
  },
  step({ sim, e, dt, ghost, spin, body, L, R, F, ph, go, next, touch }) {
    const p = sim.p,
      sp = ph ? 1.2 : 1,
      fly = (x: number, y: number, v: number) => {
        e.x += clamp(x - e.x, -v * dt, v * dt);
        e.y += clamp(y - e.y, -v * dt, v * dt);
      };
    let open = false,
      harm = true;
    e.chew = 0;
    switch (e.mode) {
      case 'idle':
        harm = false;
        fly((L + R) / 2 + Math.sin(sim.t * 1.3) * 4, F + 5.6, 9);
        if (e.mt > 0.8 / sp) next(SEQ);
        break;
      case 'mail': {
        // 양쪽에서 편지가 번갈아 난다. 밟으면 튀어 오르고, 옆으로 부딪히면 베인다
        open = e.mt > 0.5;
        harm = false;
        const n = 5 + ph;
        fly((L + R) / 2 + Math.sin(sim.t * 0.9) * 3, F + 5.4, 4);
        if (e.k2 < n && e.mt > 0.3 + e.k2 * 0.85) {
          const s = e.k2 % 2 ? -1 : 1;
          e.mail.push({ x: s > 0 ? L + 0.5 : R - 0.5, y: F + 1.5, v: s * 6.4 * sp, t: 0 });
          e.k2++;
        }
        if (e.k2 >= n && !e.mail.length) go('idle');
        break;
      }
      case 'bite': {
        // 바닥까지 내려와 한쪽 끝에서 다른 끝까지 갈아 나간다
        const w = 0.95 / sp;
        if (!e.k2) {
          e.side = p.x > (L + R) / 2 ? 1 : -1;
          e.k2 = 1;
        }
        e.chew = 1;
        if (e.mt < w) {
          fly(e.side > 0 ? L + 1.6 : R - 1.6, F, 26);
        } else {
          e.y = F;
          e.x += e.side * 15 * sp * dt;
          if (e.x > R - 1.5 || e.x < L + 1.5) {
            sim.ev('clang', { x: e.x, y: F + 1 });
            go('idle');
          }
        }
        break;
      }
      case 'strips':
        // 잘린 종이 다발이 빈틈 하나만 남기고 떨어진다
        harm = false;
        fly((L + R) / 2, F + 6.6, 9);
        if (e.k2 < 2 + ph && e.mt > 0.2 + e.k2 * (ph ? 1.15 : 1.35)) {
          const n = 7,
            w = (R - L) / n,
            here = Math.floor((p.x - L) / w),
            gap = clamp(here + ((e.seq + e.k2) % 2 ? 2 : -2), 0, n - 1);
          for (let i = 0; i < n; i++) if (i !== gap) e.strips.push({ x: L + i * w, w, t: 0 });
          e.k2++;
        }
        if (e.k2 >= 2 + ph && !e.strips.length) go('idle');
        break;
    }
    e.open += ((open || e.stun > 0 ? 1 : 0) - e.open) * Math.min(1, 9 * dt);
    for (const m of e.mail) {
      m.t += dt;
      m.x += m.v * dt;
      m.y = F + 1.5 + Math.sin(m.t * 3) * 0.35;
      const q = { x: m.x - 0.7, y: m.y - 0.25, w: 1.4, h: 0.5 };
      if (spin && hit(spin, q)) {
        m.x = 1e6; // 휘두르면 찢어질 뿐이다
        sim.ev('pop', { x: q.x + 0.7, y: q.y });
        continue;
      }
      if (!ghost && hit(q, body)) {
        if (p.vy < 0 && p.y > m.y - 0.35) {
          sim.stompBounce(0.25);
          p.vy = 24; // 종이 한 장이 발판이 된다
          sim.ev('boing', { x: m.x, y: m.y });
          m.x = 1e6;
        } else touch(q);
      }
    }
    e.mail = e.mail.filter((m: { x: number }) => m.x > L - 0.5 && m.x < R + 0.5);
    for (const s of e.strips) {
      s.t += dt;
      if (s.t > 0.95 && s.t < 1.15) touch({ x: s.x + 0.15, y: F, w: s.w - 0.3, h: 9 });
    }
    e.strips = e.strips.filter((s: { t: number }) => s.t < 1.3);
    return [
      { x: e.x - 1.2, y: e.y + 0.9, w: 2.4, h: 1.7, open, harm: false },
      { x: e.x - 1.4, y: e.y, w: 2.8, h: e.mode === 'bite' ? 2 : 1, open: false, harm },
    ];
  },
};
