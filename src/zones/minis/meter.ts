import type { MiniDef } from '../../engine/mini.ts';
import { clamp } from '../../engine/physics.ts';

/** 한 박의 길이와, 똑 소리에 발소리가 묻히는 시간 */
export const BEAT = 0.9;
export const MASK = 0.42;
/**
 * 소음계. 듣는 동안에는 소리를 내면 안 된다. 메트로놈이 똑 하는 순간의 움직임만 묻힌다.
 * 박자에 맞춰 몇 걸음씩 다가가 때린다. 바늘이 끝까지 가면 소리 난 자리를 두들긴다.
 */
export const meter: MiniDef = {
  k: 'meter',
  zone: 'anechoic',
  hp: 24,
  cry: '“…조용히.”',
  text: {
    name: '소음계 0 dB',
    def: '이 방에서 마지막까지 소리를 재던 계측기',
    weak: ['spin'],
    desc: '똑, 하는 순간에만 움직인다. 멈춰 있으면 바늘은 오르지 않는다. 가까이 붙은 뒤에도 박자를 기다린다.',
    more: '기록지의 마지막 줄은 숫자가 아니었다. “오늘 처음으로 배달 로봇의 발소리를 쟀다. 반가운 소리로 분류함.”',
    need: 1,
  },
  init(e, L, _R, F) {
    Object.assign(e, { x: L + 3, y: F, side: -1, loud: 0, beat: 0, hits: [], ear: 0, rounds: 0 });
  },
  shut(e) {
    e.loud = 0;
    e.side *= -1;
    e.rounds = 0;
  },
  step({ sim, e, dt, ghost, spin, L, R, F, ph, go, touch }) {
    const p = sim.p,
      B = ph ? BEAT * 0.88 : BEAT;
    const home = e.side < 0 ? L + 3 : R - 3;
    e.x += clamp(home - e.x, -30 * dt, 30 * dt);
    const moving = Math.abs(home - e.x) > 0.2;
    let open = false;
    const was = e.beat;
    e.beat = (e.beat + dt / B) % 1;
    const tick = e.beat < was;
    if (tick && e.mode === 'hear') sim.ev('tock', { x: e.x, y: F + 2 });
    e.mask = e.beat * B < MASK;
    switch (e.mode) {
      case 'idle':
        e.loud = Math.max(0, e.loud - dt);
        if (!moving && e.mt > 0.7) {
          e.beat = 0.999;
          go('hear');
        }
        break;
      case 'hear': {
        // 바늘은 박자 밖에서 낸 소리에만 움직인다
        open = true;
        if (!ghost && e.mt > B) {
          let n = 0;
          if (!e.mask) {
            if (Math.abs(p.vx) > 2.5) n += dt * 2.4;
            if (!p.ground) n += dt * 1.2;
            if (spin && !e.spun) n += 0.45;
          }
          e.loud = clamp(e.loud + n - (n ? 0 : dt * 0.16), 0, 1);
        }
        e.spun = !!spin;
        if (e.loud >= 1) {
          sim.ev('screech', { x: e.x, y: F + 2 });
          e.loud = 1;
          go('shout');
        } else if (e.mt > B * (ph ? 9 : 11)) go('sweep');
        break;
      }
      case 'shout':
        // 소리 난 자리를 다섯 번 두들긴다
        if (e.k2 < 5 + ph * 2 && e.mt > 0.25 + e.k2 * (ph ? 0.36 : 0.44)) {
          e.hits.push({ x: clamp(p.x + p.vx * 0.25, L + 1.4, R - 1.4), t: 0 });
          e.k2++;
        }
        e.loud = Math.max(0, e.loud - dt * 0.4);
        if (e.k2 >= 5 + ph * 2 && !e.hits.length) go('idle');
        break;
      case 'sweep':
        // 너무 오래 조용하면 스스로 소리를 낸다. 바닥을 타고 온다
        if (e.k2 < 3 + ph && e.mt > 0.3 + e.k2 * (ph ? 0.72 : 0.9)) {
          e.wave = [...(e.wave ?? []), { x: e.x, d: -e.side }];
          e.k2++;
          sim.ev('tock', { x: e.x, y: F });
        }
        if (e.k2 >= 3 + ph && !(e.wave ?? []).length) go('idle');
        break;
    }
    e.ear += ((open || e.stun > 0 ? 1 : 0) - e.ear) * Math.min(1, 8 * dt);
    for (const h of e.hits) {
      const w0 = h.t;
      h.t += dt;
      if (w0 < 0.5 && h.t >= 0.5) sim.ev('slam', { x: h.x, y: F });
      if (h.t > 0.5 && h.t < 0.7) touch({ x: h.x - 1.5, y: F, w: 3, h: 8 });
    }
    e.hits = e.hits.filter((h: { t: number }) => h.t < 0.85);
    for (const w of e.wave ?? []) {
      w.x += w.d * 12 * dt;
      touch({ x: w.x - 0.35, y: F, w: 0.7, h: 0.9 });
    }
    e.wave = (e.wave ?? []).filter((w: { x: number }) => w.x > L && w.x < R);
    // 들키지 않고 붙었을 때만 통한다
    return [{ x: e.x - 1, y: F, w: 2, h: 2.8, open: open && !moving, harm: !open && !moving }];
  },
};
