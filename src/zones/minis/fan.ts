import type { MiniDef } from '../../engine/mini.ts';
import { clamp } from '../../engine/physics.ts';

const SEQ = [
  ['pull', 'ice', 'blow', 'pull'],
  ['blow', 'pull', 'ice', 'pull', 'ice'],
];
/**
 * 순환 팬. 빨아들일 때는 등을 보이고 달아나고, 내뿜을 때는 바람을 안고 다가간다.
 * 바람이 끝나면 날개가 멎는다. 끝까지 버틴 만큼 때릴 거리가 남는다.
 */
export const fan: MiniDef = {
  k: 'fan',
  zone: 'server',
  hp: 16,
  cry: '“온도 이상. 이물질을 배출합니다.”',
  text: {
    name: '순환 팬 F-12',
    def: '멈추는 법을 잊은 냉각 팬',
    weak: ['spin', 'jump'],
    desc: '날개가 도는 쪽을 보면 바람의 방향을 안다. 바람이 끝난 직후에만 날개가 멎는다.',
    more: '필터에 낀 것은 먼지가 아니라 잘게 부서진 자장가였다. 데키가 아는 노래였다.',
    need: 1,
  },
  init(e, L, R, F) {
    Object.assign(e, { x: L + 1.8, y: F + 0.2, side: -1, wind: 0, rot: 0, shards: [], drops: [], open: 0 });
  },
  shut(e) {
    e.shards = [];
    e.swap = 1;
  },
  step({ sim, e, dt, L, R, F, ph, go, next, push, touch }) {
    const p = sim.p,
      sp = ph ? 1.2 : 1,
      far = e.side < 0 ? R : L, // 팬의 맞은편 벽
      toFan = e.side; // 데키에서 팬 쪽
    let open = false,
      harm = true;
    e.wind = 0;
    if (e.swap) {
      e.swap = 0;
      e.side *= -1;
    }
    const home = e.side < 0 ? L + 1.8 : R - 1.8;
    e.x += clamp(home - e.x, -34 * dt, 34 * dt);
    const moving = Math.abs(home - e.x) > 0.2;
    if (moving) harm = false;
    const shard = (y: number, v: number) => e.shards.push({ x: v > 0 ? L + 0.6 : R - 0.6, y: F + y, v });
    switch (e.mode) {
      case 'idle':
        harm = false;
        e.rot += dt * 4;
        if (!moving && e.mt > 0.55) next(SEQ);
        break;
      case 'pull': {
        // 0.7초 역회전으로 예고하고 빨아들인다. 뒤에서 얼음이 날아온다
        const w = 0.7,
          dur = ph ? 3.1 : 2.7;
        e.rot -= dt * (e.mt < w ? 9 : 30);
        if (e.mt > w) {
          e.wind = toFan;
          push(toFan * Math.min(1, (e.mt - w) * 2) * (ph ? 7 : 6.2));
          const gap = ph ? 0.62 : 0.78;
          if (e.k2 < 4 && e.mt > w + 0.3 + e.k2 * gap) {
            shard(e.k2 % 2 ? 1.5 : 0.35, toFan * 12 * sp);
            e.k2++;
          }
        }
        if (e.mt > w + dur) go('stall');
        break;
      }
      case 'blow': {
        // 내뿜는다. 맞은편 벽은 얼어붙어 닿으면 다친다
        const w = 0.7,
          dur = 2.6;
        e.rot += dt * (e.mt < w ? 9 : 30);
        e.frost = Math.min(1, e.mt / w);
        if (e.mt > w) {
          e.wind = -toFan;
          push(-toFan * Math.min(1, (e.mt - w) * 2) * (ph ? 6.6 : 5.8));
          touch({ x: far - 1.1, y: F, w: 2.2, h: 9 });
          const gap = ph ? 0.7 : 0.9;
          if (e.k2 < 3 && e.mt > w + 0.35 + e.k2 * gap) {
            e.shards.push({ x: e.x - toFan * 1.4, y: F + (e.k2 % 2 ? 1.5 : 0.35), v: -toFan * 11 * sp });
            e.k2++;
          }
        }
        if (e.mt > w + dur) go('stall');
        break;
      }
      case 'ice':
        // 고드름이 데키 쪽부터 차례로 떨어진다
        harm = false;
        e.rot += dt * 6;
        if (e.k2 < 5 + ph * 2 && e.mt > 0.2 + e.k2 * (ph ? 0.3 : 0.38)) {
          e.drops.push({ x: clamp(p.x, L + 0.8, R - 0.8), y: F + 9, t: 0 });
          e.k2++;
        }
        if (e.k2 >= 5 + ph * 2 && !e.drops.length) go('idle');
        break;
      case 'stall':
        open = e.mt > 0.15;
        harm = false;
        e.rot += dt * Math.max(0, 2 - e.mt * 2);
        if (e.mt > (ph ? 2.1 : 2.5)) {
          e.swap = 1;
          go('idle');
        }
        break;
    }
    if (e.mode !== 'blow') e.frost = Math.max(0, (e.frost ?? 0) - dt * 2);
    e.open += ((open || e.stun > 0 ? 1 : 0) - e.open) * Math.min(1, 10 * dt);
    for (const s of e.shards) {
      s.x += s.v * dt;
      touch({ x: s.x - 0.4, y: s.y - 0.2, w: 0.8, h: 0.55 });
    }
    e.shards = e.shards.filter((s: { x: number }) => s.x > L && s.x < R);
    for (const d of e.drops) {
      d.t += dt;
      if (d.t > 0.55) d.y -= 24 * dt;
      if (d.t > 0.55) touch({ x: d.x - 0.35, y: d.y, w: 0.7, h: 1.3 });
      if (d.y <= F) sim.ev('pop', { x: d.x, y: F + 0.3 });
    }
    e.drops = e.drops.filter((d: { y: number }) => d.y > F);
    return [{ x: e.x - 1.3, y: F, w: 2.6, h: 3.4, open, harm: harm && !open }];
  },
};
