import type { MiniDef } from '../../engine/mini.ts';

const SEQ = [
  ['sweep', 'slides', 'sweep'],
  ['slides', 'sweep', 'slides', 'sweep', 'sweep'],
];
export const HALF = 0.17; // 빛의 반각(라디안)
/**
 * 환등기. 빛에 닿으면 덴다. 떠다니는 필름통의 그림자에 숨어 버틴다.
 * 한 바퀴를 다 비추면 전구가 달아올라 바닥으로 내려와 식힌다.
 */
export const projector: MiniDef = {
  k: 'projector',
  zone: 'antenna',
  hp: 20,
  cry: '“기억은 비추면 바랩니다.”',
  text: {
    name: '환등기 백야',
    def: '필름이 하얗게 바랠 때까지 비추는 영사기',
    weak: ['spin', 'jump'],
    desc: '빛은 필름통을 뚫지 못한다. 그림자에 붙어 함께 움직인다. 전구가 식는 동안은 내려앉는다.',
    more: '맨 끝에 끼워진 한 장은 바래지 않았다. 외벽에 매달린 데키가 손을 흔드는 사진이었다.',
    need: 1,
  },
  init(e, L, R, F) {
    Object.assign(e, { x: (L + R) / 2, y: F + 9.5, a: 0, lit: 0, cans: [], open: 0, slot: -1 });
    e.cans = [
      { x: (L + R) / 2 - 6, y: F + 4.2, v: 1 },
      { x: (L + R) / 2 + 6, y: F + 4.2, v: -1 },
    ];
  },
  step({ sim, e, dt, ghost, L, R, F, ph, go, next }) {
    const p = sim.p,
      mid = (L + R) / 2,
      top = F + 9.5;
    let open = false;
    e.lit = 0;
    const beams: number[] = [];
    // 필름통은 빛보다 조금 앞서 천천히 오간다
    for (const c of e.cans) {
      c.x += c.v * (ph ? 3.6 : 3) * dt;
      if (Math.abs(c.x - mid) > 10) c.v = c.x < mid ? 1 : -1; // 그림자가 벽 밖으로 나가지 않는 폭
      c.y = F + 4.2 + Math.sin(sim.t * 1.4 + c.v) * 0.2;
    }
    switch (e.mode) {
      case 'idle':
        e.x += (mid - e.x) * Math.min(1, 3 * dt);
        e.y += (top - e.y) * Math.min(1, 4 * dt);
        if (e.mt > 0.9) {
          next(SEQ);
          e.side = p.x > mid ? -1 : 1;
        }
        break;
      case 'sweep': {
        // 한쪽 끝에서 다른 끝까지 훑고 돌아온다
        const w = 0.9,
          T = ph ? 2.7 : 3.3,
          u = (e.mt - w) / T,
          span = Math.atan2(R - mid, 9.5) + 0.12,
          pos = u < 0 ? -1 : u < 1 ? -1 + u * 2 : 1 - (u - 1) * 2;
        e.a = pos * span * e.side;
        e.lit = u < 0 ? 0.25 : 1;
        beams.push(e.a);
        if (ph && u >= 0) beams.push(-e.a);
        if (u >= 2) go('cool');
        break;
      }
      case 'slides': {
        // 찰칵, 다섯 칸 가운데 하나만 어둡다. 다음에 어두울 칸이 먼저 깜박인다
        const T = ph ? 1.25 : 1.45,
          i = Math.floor(e.mt / T),
          u = e.mt / T - i,
          n = 4 + ph;
        if (i !== e.k2 - 1) {
          e.k2 = i + 1;
          // 어두운 칸은 늘 바로 옆으로 옮겨 간다
          if (e.slot < 0) e.slot = Math.max(0, Math.min(4, Math.floor((p.x - L) / ((R - L) / 5))));
          const d = (i * 3 + e.seq) % 2 ? 1 : -1;
          e.slot += e.slot + d < 0 || e.slot + d > 4 ? -d : d;
          sim.ev('tock', { x: e.x, y: e.y });
        }
        if (i >= n) {
          e.slot = -1;
          go('cool');
          break;
        }
        e.flashOn = u > 0.76;
        if (e.flashOn && !ghost) {
          const w = (R - L) / 5,
            at = Math.floor((p.x - L) / w);
          if (at !== e.slot) sim.hurt(p.x + p.face);
        }
        break;
      }
      case 'cool':
        e.flashOn = false;
        e.y = Math.max(F, e.y - 22 * dt);
        if (e.y <= F) {
          if (!e.k2) {
            e.k2 = 1;
            e.mt = 0;
            sim.ev('slam', { x: e.x, y: F });
          }
          open = true;
        }
        if (e.k2 && e.mt > (ph ? 1.7 : 2.1)) go('idle');
        break;
    }
    if (e.mode !== 'slides') e.flashOn = false;
    e.beams = beams;
    e.open += ((open || e.stun > 0 ? 1 : 0) - e.open) * Math.min(1, 9 * dt);
    if (e.lit === 1 && !ghost) {
      const cx = p.x,
        cy = p.y + 0.6,
        to = Math.atan2(cx - e.x, e.y - cy);
      for (const a of beams) {
        if (Math.abs(to - a) > HALF) continue;
        const shade = e.cans.some((c: { x: number; y: number }) => {
          if (cy > c.y) return false;
          const k = (e.y - c.y) / (e.y - cy),
            at = e.x + (cx - e.x) * k;
          return Math.abs(at - c.x) < 1.5;
        });
        if (!shade) sim.hurt(p.x + p.face);
      }
    }
    e.shadeOf = (c: { x: number; y: number }) => e.x + ((c.x - e.x) * (e.y - F)) / Math.max(0.5, e.y - c.y);
    return [{ x: e.x - 1.2, y: e.y, w: 2.4, h: 2, open, harm: !open && e.mode !== 'idle' }];
  },
};
