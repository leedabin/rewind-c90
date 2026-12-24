import type { MiniDef } from '../../engine/mini.ts';
import { clamp, hit } from '../../engine/physics.ts';

interface Box {
  x: number;
  c: number;
  /** 되돌아가는 중 */
  back?: boolean;
}
const SEQ = [
  ['load', 'stamp', 'load', 'stamp'],
  ['load', 'load', 'stamp', 'load', 'stamp'],
];
/**
 * 분류기. 등에 뜬 무늬와 같은 짐만 받아 준다. 같은 무늬의 짐을 휘둘러 돌려보내면 목이 막혀 뚜껑이 열린다.
 * 다른 무늬는 뛰어넘는다. 잘못 돌려보내면 그 자리에서 터진다.
 */
export const sorter: MiniDef = {
  k: 'sorter',
  zone: 'dock',
  hp: 20,
  cry: '“주소 불명. 반송합니다.”',
  text: {
    name: '분류기 SORT-3',
    def: '받는 사람이 없는 짐만 골라내는 자동 분류기',
    weak: ['spin', 'jump'],
    desc: '머리의 무늬와 같은 짐만 받는다. 그 짐을 휘둘러 돌려보내면 목이 막힌다. 나머지는 뛰어넘는다.',
    more: '반송함 맨 밑에 데키 앞으로 온 엽서가 있었다. 주소가 “저기 오는 애”라서 분류하지 못했다.',
    need: 1,
  },
  init(e, L, R, F) {
    Object.assign(e, { x: R - 1.6, y: F, side: 1, c: 0, box: [], pads: [], hop: 0, open: 0 });
  },
  shut(e) {
    e.box = [];
    e.side *= -1;
  },
  step({ sim, e, dt, ghost, spin, body, L, R, F, ph, go, next, push, touch }) {
    const p = sim.p,
      home = e.side > 0 ? R - 1.6 : L + 1.6;
    // 반대편으로 갈 때는 천장 레일을 탄다
    if (Math.abs(e.x - home) > 0.1) {
      e.hop = Math.min(1, e.hop + dt * 5);
      if (e.hop >= 1) e.x += clamp(home - e.x, -26 * dt, 26 * dt);
    } else e.hop = Math.max(0, e.hop - dt * 4);
    e.y = F + e.hop * 9;
    const busy = e.hop > 0.02;
    let open = false;
    e.belt = 0;
    switch (e.mode) {
      case 'idle':
        if (!busy && e.mt > 0.6) {
          next(SEQ);
          if (e.mode === 'load') {
            // 짐 넷 가운데 하나만 무늬가 맞는다. 맨 앞은 아니다
            e.c = (e.seq * 7 + Math.floor(sim.t * 10)) % 3;
            const at = 1 + ((e.seq * 5 + Math.floor(sim.t * 7)) % 3);
            e.plan = [0, 1, 2, 3].map(i => (i === at ? e.c : (e.c + 1 + ((i + e.seq) % 2)) % 3));
          } else {
            e.pads = [];
          }
        }
        break;
      case 'load': {
        e.belt = -e.side;
        push(-e.side * -2.2); // 벨트가 데키를 입 쪽으로 끈다
        const gap = ph ? 0.62 : 0.78;
        if (e.k2 < 4 && e.mt > 0.8 + e.k2 * gap) {
          e.box.push({ x: e.x - e.side * 1.8, c: e.plan[e.k2] });
          e.k2++;
          sim.ev('dropBomb', { x: e.x, y: F + 1 });
        }
        if (e.k2 >= 4 && !e.box.length) go('idle');
        break;
      }
      case 'stamp': {
        // 도장 세 개. 자리가 먼저 비친다
        const n = 3 + ph;
        if (e.pads.length < n && e.mt > 0.15 + e.pads.length * (ph ? 0.42 : 0.52)) e.pads.push({ x: clamp(p.x + p.vx * 0.22, L + 1.4, R - 1.4), t: 0 });
        for (const q of e.pads) {
          const was = q.t;
          q.t += dt;
          if (was < 0.55 && q.t >= 0.55) sim.ev('press', { x: q.x, y: F });
          if (q.t > 0.5 && q.t < 0.72) touch({ x: q.x - 1.2, y: F, w: 2.4, h: 5 });
        }
        if (e.pads.length >= n && e.pads.at(-1).t > 0.95) {
          e.pads = [];
          go('idle');
        }
        break;
      }
      case 'jam':
        open = true;
        if (e.mt > (ph ? 1.9 : 2.3)) {
          e.side *= -1;
          go('idle');
        }
        break;
    }
    e.open += ((open || e.stun > 0 ? 1 : 0) - e.open) * Math.min(1, 9 * dt);
    const v = ph ? 11 : 9.5;
    for (const b of e.box as Box[]) {
      b.x += (b.back ? e.side * 24 : -e.side * v) * dt;
      const q = { x: b.x - 0.5, y: F, w: 1, h: 1 };
      if (b.back) {
        if ((e.x - b.x) * e.side < 1.4) {
          e.box = [];
          sim.ev('slam', { x: e.x, y: F + 1 });
          go('jam');
          break;
        }
        continue;
      }
      if (spin && hit(spin, q)) {
        if (b.c === e.c) {
          b.back = true;
          sim.addFlow(10, 'return');
          sim.ev('deflect', { x: b.x, y: F + 0.6 });
        } else {
          b.x = 1e6;
          sim.ev('blast', { x: q.x, y: F + 0.6 });
          sim.hurt(q.x, 1);
        }
      } else if (!ghost) touch({ ...q, w: 0.9, h: 0.85 });
    }
    void body;
    e.box = e.box.filter((b: Box) => b.x > L - 1 && b.x < R + 1);
    return [{ x: e.x - 1.3, y: e.y, w: 2.6, h: 2.6, open, harm: !open && !busy }];
  },
};
