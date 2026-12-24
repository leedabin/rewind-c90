import type { MiniDef, Part } from './rules.ts';
import { clamp } from '../../engine/physics.ts';

const REC = 2.3;
/**
 * 더빙 데크. 녹음하는 동안 데키의 움직임을 전부 담고, 재생하면 그 복사본이 같은 길을 달린다.
 * 본체는 녹음의 한가운데 자리로 옮겨 와 문을 연다. 녹음 때 어디를 지나는지가 곧 공략이다.
 */
export const dub: MiniDef = {
  zone: 'server',
  hp: 20,
  cry: '“원본은 하나면 충분하다.”',
  text: {
    name: '더빙 데크 X2',
    def: '무엇이든 똑같이 베끼는 복제 장치',
    weak: ['spin', 'jump'],
    desc: '빨간 불이 켜진 동안의 움직임을 그대로 재생한다. 재생할 때 문이 열린다. 녹음될 때 멀리 달려 두면 복사본이 비켜 준다.',
    more: '안에 든 테이프는 첫 줄만 수천 번 겹쳐 있었다. “데키야, 들려?” 답이 녹음될 때까지 다시 시작한 모양이다.',
    need: 1,
  },
  pose: () => ({ y: 0 }),
  init(e, L, R, F) {
    Object.assign(e, { x: (L + R) / 2, y: F + 7, rec: [], tapes: [], open: 0, tx: null });
  },
  step({ sim, e, dt, ghost, L, R, F, go, touch }) {
    const p = sim.p,
      n = e.hp > 12 ? 1 : e.hp > 4 ? 2 : 3,
      parts: Part[] = [];
    let open = false,
      harm = true;
    e.lamp = e.mode === 'rec' ? 1 : e.mode === 'play' ? 2 : 0;
    switch (e.mode) {
      case 'idle':
        e.x += (clamp((L + R) / 2 + Math.sin(sim.t) * 8, L + 3, R - 3) - e.x) * Math.min(1, 3 * dt);
        e.y += (F + 7 - e.y) * Math.min(1, 4 * dt);
        e.open += (0 - e.open) * Math.min(1, 8 * dt);
        harm = false;
        if (e.mt > 0.8) {
          e.rec = [];
          go('rec');
          sim.ev('rec');
        }
        break;
      case 'rec':
        harm = false;
        e.y = F + 7 + Math.sin(sim.t * 5) * 0.15;
        if (!ghost) e.rec.push([p.x, p.y, p.spinT > 0 ? 1 : 0, p.face]);
        if (e.k2 < 1 + n && e.mt > 0.45 + e.k2 * 0.6) {
          e.k2++;
          const d = Math.hypot(p.x - e.x, p.y + 0.6 - e.y) || 1;
          sim.shoot(e.x, e.y, ((p.x - e.x) / d) * 9.5, ((p.y + 0.6 - e.y) / d) * 9.5);
        }
        if (e.mt > REC && e.rec.length > 60) {
          e.tapes = [...e.tapes, e.rec].slice(-n);
          const m = e.rec[e.rec.length >> 1];
          e.tx = clamp(m[0], L + 2, R - 2);
          go('move');
        }
        break;
      case 'move': // 어디에 내려앉을지 바닥에 먼저 보인다
        harm = false;
        e.x += (e.tx - e.x) * Math.min(1, 9 * dt);
        if (e.mt > 0.45) e.y = Math.max(F, e.y - 34 * dt);
        if (e.y <= F && e.mt > 0.6) {
          sim.ev('slam', { x: e.x, y: F });
          go('play');
        }
        break;
      case 'play': {
        const i = Math.floor(e.mt * 60 * (n > 1 ? 1.2 : 1.05));
        open = e.mt > 0.2;
        harm = false;
        e.open += (1 - e.open) * Math.min(1, 9 * dt);
        let left = false;
        e.copies = e.tapes.map((q: number[][]) => {
          if (i < q.length) left = true;
          return q[Math.min(i, q.length - 1)];
        });
        // 복사본은 본체의 문이 열리는 자리를 반드시 지난다. 스핀까지 따라 한다
        for (const c of e.copies)
          if (i > 14 && left) touch(c[2] ? { x: c[0] - 1, y: c[1], w: 2, h: 1.2 } : { x: c[0] - 0.3, y: c[1] + 0.1, w: 0.6, h: 1 });
        if (!left) {
          e.copies = [];
          go('idle');
        }
        break;
      }
    }
    if (e.mode !== 'play') e.copies = [];
    parts.push({ x: e.x - 1.2, y: e.y, w: 2.4, h: 2.2, open, harm });
    return parts;
  },
};
