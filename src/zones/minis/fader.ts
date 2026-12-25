import type { MiniDef } from './rules.ts';
import type { Ent } from '../../engine/types.ts';
import { crestAt } from '../../things/horn.ts';
import { clamp } from '../../engine/physics.ts';

/** 바닥 페이더의 수, 매달려 있는 높이, 소리의 너비와 낮은 것과 높은 것의 디디는 높이 */
export const LANES = 7;
const UP = 6.7,
  CW = 3,
  LOW = 0.85,
  HIGH = 3.2;
interface Wave {
  x: number;
  d: number;
  hi: boolean;
  c: Ent;
}
const SEQ = [
  ['song', 'eq'],
  ['eq', 'song'],
];
/**
 * 믹싱 콘솔. 천장에 매달려 소리를 흘려보낸다. 돌아가는 동안에는 덮개의 날이 무엇이든 튕겨 낸다.
 * 멈추면 날이 멎어 속이 보이고, 흐르던 소리는 거기까지 오르는 발판이 된다. 한 대 맞으면 줄이 풀려 떨어진다.
 */
export const fader: MiniDef = {
  zone: 'anechoic',
  hp: 30,
  cry: '“모든 채널, 음소거.”',
  text: {
    name: '콘솔 MUTE-8',
    def: '소리마다 크기를 정해 주던 믹싱 콘솔',
    weak: ['rew', 'spin'],
    desc: '높은 소리가 바로 밑을 지날 때 멈춘다. 굳은 소리를 밟고 올라 날이 멎은 속을 친다. 떨어지면 두 번 더.',
    more: '여덟 번째 채널에는 “데키”라고 적힌 테이프가 붙어 있었다. 페이더는 끝까지 올라가 있었고, 접착제로 붙여 놓았다.',
    need: 1,
  },
  init(e, L, R, F) {
    Object.assign(e, { x: (L + R) / 2, y: F + UP, tx: (L + R) / 2, waves: [], lane: Array(LANES).fill(9), last: e.hp, open: 0, from: 1 });
  },
  pose: () => ({ y: 0, mode: 'clip', open: 0.4 }),
  shut(e) {
    e.waves = [];
  },
  crests: e => (e.waves as Wave[]).map(w => w.c),
  step({ sim, e, dt, ghost, L, R, F, ph, go, next, touch }) {
    const still = sim.still > 0,
      w = (R - L) / LANES;
    // 속을 맞으면 매달린 줄이 풀린다
    if (e.hp < e.last && e.y > F + 3) {
      go('clip');
      e.waves = [];
      sim.ev('winch', { x: e.x, y: e.y + 1.5 });
    }
    e.last = e.hp;
    const down = e.mode === 'clip' && e.mt < (ph ? 2.3 : 2.7);
    if (down && e.y > F) {
      e.fall = (e.fall ?? 0) + 90 * dt;
      e.y = Math.max(F, e.y - e.fall * dt);
      if (e.y === F) sim.ev('slam', { x: e.x, y: F });
    } else if (!down) {
      e.fall = 0;
      e.y = Math.min(F + UP, e.y + 9 * dt);
      e.x += clamp(e.tx - e.x, -4 * dt, 4 * dt);
    }
    const hung = e.y > F + UP - 0.3;
    switch (e.mode) {
      case 'idle':
        if (hung && e.mt > 0.5) {
          e.from *= -1;
          e.tx = (L + R) / 2 + (((e.seq * 5) % 3) - 1) * 5;
          next(SEQ);
        }
        break;
      case 'song': {
        // 낮은 소리는 뛰어넘고, 높은 소리는 머리 위로 지나간다
        const gap = ph ? 0.72 : 0.86,
          n = 9 + ph * 3;
        if (e.k2 < n && e.mt > 0.5 + e.k2 * gap) {
          const hi = e.k2 % 3 !== 2,
            x = e.from > 0 ? L + 1 : R - 1;
          e.waves.push({ x, d: e.from, hi, c: crestAt(`fader~${e.seq}~${e.k2}`, x, F + (hi ? HIGH : LOW), CW) });
          sim.ev('tock', { x, y: F + 2 });
          e.k2++;
        }
        if (e.k2 >= n && !e.waves.length) go('idle');
        break;
      }
      case 'eq': {
        // 바닥의 페이더가 한쪽 끝에서 다른 쪽 끝으로 차례로 솟는다
        const step = ph ? 0.2 : 0.24,
          sweeps = 3 + ph,
          each = LANES * step + 0.75;
        e.lane = e.lane.map((_: number, i: number) => {
          let best = 9;
          for (let s = 0; s < sweeps; s++) {
            const at = 0.9 + s * each + ((s % 2 ? -1 : 1) * e.from > 0 ? i : LANES - 1 - i) * step,
              u = e.mt - at;
            if (u > -0.6 && u < 0.34) best = u;
          }
          return best;
        });
        e.lane.forEach((u: number, i: number) => {
          if (u >= 0 && u < dt) sim.ev('tock', { x: L + (i + 0.5) * w, y: F });
          if (u >= 0 && u < 0.26) touch({ x: L + i * w + 0.3, y: F, w: w - 0.6, h: 1.9 });
        });
        if (e.mt > 0.9 + sweeps * each) go('idle');
        break;
      }
      case 'clip':
        if (!down && hung) go('idle');
        break;
    }
    if (e.mode !== 'eq') e.lane.fill(9);
    for (const q of e.waves as Wave[]) {
      q.x += q.d * (ph ? 7.4 : 6.4) * dt;
      q.c.x = q.x - CW / 2;
      if (!ghost) touch({ x: q.c.x + 0.2, y: q.c.y, w: CW - 0.4, h: q.c.h });
    }
    e.waves = (e.waves as Wave[]).filter(q => q.x > L + 0.5 && q.x < R - 0.5);
    const low = down && e.y <= F,
      open = still || low;
    e.open += ((open || e.stun > 0 ? 1 : 0) - e.open) * Math.min(1, 14 / 60);
    return [{ x: e.x - 2, y: e.y, w: 4, h: 1.9, open, harm: !open && hung }];
  },
};
