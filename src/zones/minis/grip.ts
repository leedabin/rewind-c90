import type { MiniDef } from './rules.ts';
import { clamp, hit } from '../../engine/physics.ts';
import type { Ent } from '../../engine/types.ts';

const SEQ = [
  ['drop', 'low', 'drop', 'toss', 'drop', 'high'],
  ['toss', 'drop', 'drop', 'low', 'high', 'drop', 'toss', 'low', 'drop'],
];
/**
 * 하역 크레인 집게. 불빛을 읽으면 된다: 주황은 낮게(뛰어넘기), 파랑은 높게(가만히 있기), 빨강은 내리꽂기(비키고 때리기).
 * 스스로 떨어뜨린 배터리에 내리꽂히면 크게 다친다.
 */
export const grip: MiniDef = {
  zone: 'dock',
  hp: 28,
  cry: '“미분류 화물. 분쇄합니다.”',
  text: {
    name: '집게손 G-9',
    def: '주소 없는 화물을 부수는 하역 크레인',
    weak: ['spin', 'jump'],
    desc: '불빛이 먼저 알려 준다. 바닥에 꽂힌 동안만 관절이 드러난다. 직접 떨어뜨린 배터리 위로 유인할 수도 있다.',
    more: '조종석 안쪽에 쪽지가 붙어 있었다. “데키가 지나갈 땐 살살. 겁이 많으니까.”',
    need: 1,
  },
  zoom: 1.16,
  pose: () => ({ y: 8.3 }),
  init(e, L, R, F) {
    Object.assign(e, { x: (L + R) / 2, y: F + 8.6, light: 0 });
  },
  step({ sim, e, dt, ghost, body, L, R, F, ph, go, next }) {
    const p = sim.p,
      sp = ph ? 1.28 : 1,
      fly = (x: number, y: number, v: number) => {
        e.x += (x - e.x) * Math.min(1, v * dt);
        e.y += (y - e.y) * Math.min(1, v * dt);
      };
    let open = false,
      harm = true;
    e.light = 0;
    switch (e.mode) {
      case 'idle':
        fly(clamp(p.x, L + 2, R - 2), F + 8.6, 3 * sp);
        harm = false;
        if (e.mt > 0.75 / sp) {
          next(SEQ);
          e.side = p.x > (L + R) / 2 ? -1 : 1;
        }
        break;
      case 'drop': {
        const w = 0.72 / sp;
        if (e.mt < w) {
          e.light = 1;
          if (e.mt < w - 0.2) fly(clamp(p.x, L + 1.6, R - 1.6), F + 8.8, 9);
        } else if (!e.k2) {
          e.light = 1;
          e.y -= 44 * dt;
          if (!ghost && hit(body, { x: e.x - 1.2, y: e.y, w: 2.4, h: 2 })) sim.hurt(e.x, 2); // 깔리면 두 칸
          if (e.y <= F) {
            e.y = F;
            e.k2 = 1;
            e.mt = 10;
            sim.ev('slam', { x: e.x, y: F });
            const b = sim.live.find(q => q.type === 'tnt' && !q.dead && Math.abs(q.x + 0.5 - e.x) < 2.4);
            if (b) b.fuse = 0.01;
            if (ph)
              e.waves = [
                { x: e.x, d: 1 },
                { x: e.x, d: -1 },
              ];
          }
        } else {
          open = true;
          harm = false;
          if (e.mt > 10 + (ph ? 0.85 : 1.15)) go('idle');
        }
        break;
      }
      case 'low':
      case 'high': {
        // 꽂히는 높이만 다르다. 불빛의 색으로 구별한다
        const y = F + (e.mode === 'low' ? 0.1 : 1.75),
          w = 0.85 / sp;
        e.light = e.mode === 'low' ? 2 : 3;
        if (e.mt < w) fly(e.side > 0 ? L + 1.6 : R - 1.6, y, 9);
        else {
          e.y = y;
          e.x += e.side * 19 * sp * dt;
          if (e.x > R - 1.4 || e.x < L + 1.4) {
            sim.ev('clang', { x: e.x, y: e.y + 1 });
            go('idle');
          }
        }
        break;
      }
      case 'toss':
        fly(clamp(p.x + Math.sin(sim.t * 3) * 5, L + 2, R - 2), F + 8.2, 4);
        harm = false;
        if (e.k2 < 2 + ph && e.mt > 0.35 + e.k2 * 0.5) {
          e.k2++;
          const b = { type: 'tnt', x: e.x - 0.5, y: e.y - 0.6, id: `wave:g9:${e.seq}:${e.k2}` } as Ent;
          sim.initEnt(b, e.room);
          b.fuse = 3.6;
          sim.live.push(b);
          sim.ev('dropBomb', { x: e.x, y: e.y });
        }
        if (e.mt > 1.5 + ph * 0.4) go('idle');
        break;
    }
    e.waves = (e.waves ?? []).filter((w: { x: number; d: number }) => {
      w.x += w.d * 11 * dt;
      if (Math.abs(w.x - p.x) < 0.5 && p.y < F + 0.7) sim.hurt(w.x);
      return w.x > L && w.x < R;
    });
    return [{ x: e.x - 1.3, y: e.y, w: 2.6, h: e.mode === 'high' ? 1.9 : 2.1, open, harm }];
  },
};
