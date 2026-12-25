// @ts-nocheck: 봇은 중간보스마다 다른 안쪽 값을 들여다본다
/**
 * 중간보스 난이도: npm run minis [이름]. 두 봇이 여덟 판씩 싸운다.
 * 모르는 봇은 달려들어 때리기만 하고, 아는 봇은 패턴을 읽는다.
 * 바라는 결과는 '모르는 봇은 거의 못 이기고, 아는 봇은 이긴다'이다.
 */
import { Sim } from '../src/game/sim.ts';
const LANE = (e: any, s: any, x: number) => Math.floor((x - (s.room.x + e.x1)) / ((e.x2 - e.x1) / 6));
/** 새 중간보스들의 패턴을 아는 봇. true를 돌려주면 그 프레임은 여기서 다 정했다 */
type Ctl = {
  s: any;
  e: any;
  p: any;
  o: any;
  F: number;
  L: number;
  R: number;
  mid: number;
  t: number;
  mem: number[];
  go(x: number, tol?: number): void;
  jump(): void;
};
const roam = ({ p, L, R, mem, go }: Ctl) => {
  if (!mem[0]) mem[0] = p.x > (L + R) / 2 ? -1 : 1;
  if (p.x < L + 2.5) mem[0] = 1;
  if (p.x > R - 2.5) mem[0] = -1;
  go(p.x + mem[0] * 9);
};
const smash = ({ e, p, o, go }: Ctl) => {
  const q = e.parts[0];
  go(q.x + q.w / 2, 1.5);
  if (Math.abs(q.x + q.w / 2 - p.x) < 2.6 && p.spinCd <= 0) o.spinP = 1;
};
const SMART: Record<string, (c: Ctl) => void> = {
  sorter(c) {
    const { e, p, o, go, jump } = c;
    if (e.mode === 'jam' && e.parts[0]?.open) return smash(c);
    if (e.mode === 'stamp') return roam(c);
    go(e.x - e.side * 13, 1);
    const q = e.box.filter((b: any) => !b.back && (b.x - p.x) * e.side > -0.6).sort((a: any, b: any) => (a.x - b.x) * e.side)[0];
    if (!q) return;
    const d = (q.x - p.x) * e.side;
    if (q.c === e.c) {
      if (d < 1.9 && p.spinCd <= 0) o.spinP = 1;
    } else if (d < 2.4) jump();
    if (!p.ground) o.jump = 1;
  },
  fan(c) {
    const { e, p, F, go, jump, o } = c,
      far = e.side < 0 ? c.R - 2 : c.L + 2;
    if (e.mode === 'stall') return smash(c);
    if (e.mode === 'ice') return roam(c);
    if (e.mode === 'pull') go(far, 0.3);
    else if (e.mode === 'blow') go(e.x - e.side * 5, 0.5);
    else go((c.mid + far) / 2, 1);
    for (const s of e.shards) if (s.y < F + 1 && (p.x - s.x) * Math.sign(s.v) > 0 && (p.x - s.x) * Math.sign(s.v) < 3.4) jump();
    if (!p.ground && p.vy > 6) o.jump = 1;
  },
  shredder(c) {
    const { e, p, o, F, L, R, go, jump } = c;
    if (e.mode === 'mail') {
      go(e.x, 0.6);
      for (const m of e.mail) {
        const d = (p.x - m.x) * Math.sign(m.v);
        if (d > 3.2 && d < 4.4 && p.ground) jump();
        if (d > 0 && d < 2 && p.ground && p.spinCd <= 0) o.spinP = 1;
      }
      if (!p.ground && p.vy > 0 && p.y < F + 3.2) o.jump = 1;
      if (p.y > F + 3.6 && Math.abs(e.x - p.x) < 2.8 && p.spinCd <= 0) o.spinP = 1;
    } else if (e.mode === 'bite') {
      const d = (p.x - e.x) * e.side;
      if (e.mt > 0.8 && d > 0 && d < 4.4) jump();
      if (!p.ground) o.jump = 1;
    } else if (e.mode === 'strips' && e.strips.length) {
      const w = (R - L) / 7,
        last = Math.min(...e.strips.map((q: any) => q.t)),
        at = new Set(e.strips.filter((q: any) => q.t < last + 0.05).map((q: any) => Math.round((q.x - L) / w)));
      for (let i = 0; i < 7; i++) if (!at.has(i)) go(L + (i + 0.5) * w, 0.3);
    } else go(e.x, 2);
  },
  meter(c) {
    const { e, p, o, F, jump } = c;
    if (e.mode === 'hear') {
      const d = Math.abs(e.x - p.x);
      if (!e.mask || e.beat < 0.02 || e.beat > 0.36) return;
      if (d > 2.2) c.go(e.x, 2);
      else if (p.spinCd <= 0 && e.beat < 0.2) o.spinP = 1;
    } else if (e.mode === 'shout') roam(c);
    for (const w of e.wave ?? []) if ((p.x - w.x) * w.d > 0 && (p.x - w.x) * w.d < 2.8) jump();
    void F;
  },
  fader(c) {
    const { s, e, p, o, F, go, jump, t } = c;
    if (e.mode === 'clip') return e.parts[0]?.open ? smash(c) : go(e.x, 1);
    if (s.still > 0) {
      // 굳은 소리를 밟고 올라 속을 친다
      const q = e.waves.filter((w: any) => w.hi).sort((a: any, b: any) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
      if (!q) return;
      const up = p.y > F + 3;
      go(up ? e.x : q.x, 0.5);
      if ((up && p.ground && Math.abs(e.x - p.x) < 2.6) || (p.ground && !up && Math.abs(q.x - p.x) < 1.6)) jump();
      if (!p.ground) o.jump = 1;
      if (p.y > F + 5 && p.spinCd <= 0) o.spinP = 1;
      return;
    }
    if (e.mode === 'eq') {
      const w = (c.R - c.L) / 7;
      go(c.mid, 0.6);
      for (let i = 0; i < 7; i++) {
        const x = c.L + (i + 0.5) * w;
        if (e.lane[i] > -0.17 && e.lane[i] < 0.1 && Math.abs(x - p.x) < w * 0.52) jump();
      }
      if (!p.ground) o.jump = 1;
      return;
    }
    go(e.x, 0.8);
    for (const w of e.waves) if (!w.hi && (p.x - w.x) * w.d > 0 && (p.x - w.x) * w.d < 3.4) jump();
    if (!p.ground && p.y < F + 1) o.jump = 1;
    const near = e.waves.some((w: any) => w.hi && Math.abs(w.x - e.x) < 1.2);
    if (near && p.ground && Math.abs(p.x - e.x) < 2 && p.tape >= 15 && t % 2) o.rew = 1;
  },
  projector(c) {
    const { e, p, F, L, R, go } = c;
    if (e.mode === 'cool') return e.parts[0]?.open ? smash(c) : undefined;
    if (e.mode === 'slides') return go(L + (e.slot + 0.5) * ((R - L) / 5), 0.4);
    const at = e.cans
      .map((q: any) => e.x + ((q.x - e.x) * (e.y - F - 0.6)) / (e.y - q.y))
      .sort((a: number, b: number) => Math.abs(a - p.x) - Math.abs(b - p.x))[0];
    go(at, 0.3);
  },
  ladle(c) {
    const { e, p, o, F, go, jump } = c;
    if (e.mode === 'down') return e.parts[0]?.open ? smash(c) : go(e.x, 2);
    const cold = e.pools.filter((q: any) => q.t > 2.45).sort((a: any, b: any) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
    if (cold && !e.shot && !e.stream) {
      go(cold.x, 1.5);
      if (Math.abs(cold.x - p.x) < 2.2 && p.spinCd <= 0) o.spinP = 1;
    } else roam(c);
    const dir = o.r ? 1 : o.l ? -1 : 0;
    for (const q of e.pools) if (q.t < 2.45 && dir && (q.x - p.x) * dir > 0 && (q.x - p.x) * dir < 3) jump();
    if (e.mode === 'swing' && e.y < F + 2.6 && Math.abs(e.x - p.x) < 5) jump();
    if (!p.ground) o.jump = 1;
  },
};
export function fight(k: string, room: string, at: [number, number], abil: any, skill: number, seed = 0, cells = 4) {
  const s = new Sim(),
    r = s.W.rooms[room];
  Object.assign(s.save.abil, abil);
  s.save.cells = cells;
  if (k === 'dub') {
    s.save.seen['mini:dub'] = 1;
  }
  Object.assign(s.p, { x: r.x + at[0] + seed * 0.37, y: r.y + at[1], hp: cells, inv: 0, safe: [r.x + at[0], r.y + at[1]] });
  s.room = r;
  s.t = seed * 1.7;
  s.resetRoom(r);
  const e = r.ents.find(q => q.type === 'mini')!;
  let hits = 0,
    t = 0,
    mem: number[] = [],
    lastL = -1,
    panI = -1;
  const by: any = {};
  for (; t < 60 * 150; t++) {
    const p = s.p,
      o: any = {},
      F = r.y + (e.f ?? 3),
      L = r.x + e.x1,
      R = r.x + e.x2,
      mid = (L + R) / 2;
    const go = (x: number, tol = 0.4) => {
      o.r = p.x < x - tol;
      o.l = p.x > x + tol;
    };
    const jump = () => {
      o.jump = 1;
      if (p.ground) o.jumpP = 1;
    };
    const parts = (e.parts ?? []) as any[];
    const open = parts.filter(q => q.open && q.h > 0);
    const near = (q: any) => Math.abs(q.x + q.w / 2 - p.x);
    if (!e.on && !e.dead) {
      go(
        k === 'tension'
          ? r.x + 20
          : k === 'grip'
            ? r.x + 56
            : k === 'keeper'
              ? r.x + 35
              : k === 'fan'
                ? r.x + 76
                : k === 'projector'
                  ? r.x + 15
                  : k === 'meter'
                    ? r.x + 32
                    : mid,
      );
      if (k === 'keeper' || k === 'grip') {
      }
    } else if (skill === 0) {
      // 모르는 봇: 항상 보스에게 달려들어 스핀, 가까운 위협엔 가끔 점프
      const q = parts.sort((a, b) => near(a) - near(b))[0];
      if (q && q.h > 0) {
        go(q.x + q.w / 2, 1.2);
        if (near(q) < 2.6 && p.spinCd <= 0 && t % 5 === 0) o.spinP = 1;
        if (q.y > p.y + 2 && near(q) < 3 && t % 40 < 14) jump();
      }
    } else if (SMART[k]) SMART[k]({ s, e, p, o, F, L, R, mid, t, mem, go, jump });
    else {
      if (open.length) {
        const q = open.sort((a, b) => near(a) - near(b))[0];
        let tx = q.x + q.w / 2;
        go(tx, 1.4);
        if (near(q) < 2.5 && p.spinCd <= 0) o.spinP = 1;
        if (k === 'dub')
          for (const c of e.copies)
            if (Math.hypot(c[0] - p.x, c[1] - p.y) < 2.2 && Math.abs(c[0] - p.x) > 0.2) {
              jump();
            }
      } else if (k === 'grip') {
        const q = parts[0];
        if (e.light === 1) {
          if (!mem[0]) mem[0] = p.x > mid ? -1 : 1;
          if (p.x < L + 2) mem[0] = 1;
          if (p.x > R - 2) mem[0] = -1;
          go(p.x + mem[0] * 9);
        } else if (e.light === 2) {
          mem = [];
          const d = (p.x - e.x) * e.side;
          if (e.mt > 0.85 / (e.phase ? 1.28 : 1) && d > 0 && d < 5.6) jump();
          if (!p.ground) o.jump = 1;
        } else if (e.light === 3) {
        } else {
          mem = [];
          go(mid, 3);
        }
        for (const w of e.waves ?? []) if ((p.x - w.x) * w.d > 0 && (p.x - w.x) * w.d < 2.4) jump();
        const b = s.live.find(q => q.type === 'tnt' && !q.dead && q.fuse < 1.3 && Math.abs(q.x + 0.5 - p.x) < 3.2);
        if (b) go(p.x + (p.x < b.x + 0.5 ? -5 : 5));
      } else if (k === 'dub') {
        if (e.mode === 'rec') {
          // 한쪽 끝에서 끝으로 달린다
          if (mem[0] === undefined || e.mt < 0.05) mem[0] = p.x < mid ? 1 : -1;
          go(mem[0] > 0 ? R - 2 : L + 2);
        } else {
          mem = [];
          if (e.mode === 'move') go(e.tx + (p.x < e.tx ? -4 : 4));
        }
      } else if (k === 'tension') {
        if (e.mode === 'line') {
          const hiA = e.a.y > e.b.y;
          go(e.line ? (hiA ? L + 5 : R - 5) : mid);
          const at = e.a.y + ((e.b.y - e.a.y) * (p.x - e.a.x)) / (e.b.x - e.a.x);
          if (e.line === 1 && at > p.y - 0.5 && at < p.y + 1.7 && p.dashCd <= 0) {
            o.dashP = 1;
          }
        } else
          for (const q of [e.a, e.b]) {
            const d = q.x - p.x;
            if (e.mode === 'roll' || e.mode === 'clash') {
              const act = e.mode === 'clash' || q === (e.who ? e.b : e.a);
              if (!act || e.wind || q.y > F + 3) continue;
              const v = q === e.a ? 1 : -1;
              if (-d * v > 0 && -d * v < 4.6) jump();
              if (!p.ground) o.jump = 1;
            }
            if (e.mode === 'hop' && q === (e.who ? e.b : e.a) && q.y > F + 2 && Math.abs(d) < 4) {
              go(p.x - Math.sign(d || 1) * 6);
            }
          }
      } else if (k === 'keeper') {
        const d = e.x - p.x;
        if (e.bub === 1) {
          go(p.x + (p.x > mid ? -8 : 8));
          if (p.x < L + 3) go(p.x + 9);
          if (p.x > R - 3) go(p.x - 9);
        } else if (e.bub === 2) {
          if (Math.abs(d) < 3.4) {
            go(p.x - Math.sign(d) * 8);
            if (p.dashCd <= 0) o.dashP = 1;
          }
        } else if (e.mode === 'idle') {
          if (Math.abs(d) < 4.5) go(p.x - (Math.sign(d) || 1) * 6);
        } else if (e.mode === 'hop') {
          if (e.vy !== 0) {
            go(p.x - Math.sign(e.vx || 1) * 9);
          } else if (Math.abs(d) < 5) go(p.x - Math.sign(d) * 7);
        }
        for (const g of e.globs) if (Math.hypot(g.x - p.x, g.y - p.y - 0.6) < 1.9 && p.spinCd <= 0) o.spinP = 1;
      } else if (k === 'stereo') {
        if (e.mode === 'pan') {
          if (e.lamp >= 0 && e.lamp !== lastL) {
            mem.push(e.lamp);
          }
          lastL = e.lamp;
          const sh = e.order.length * 0.5,
            u = e.mt - sh - 0.5,
            b = 0.86 / (e.phase ? 1.08 : 1);
          const i = u < 0 ? 0 : Math.floor(u / b);
          if (e.mt > sh * 0.0 + 0.3) {
            const w = (R - L) / 6;
            go(L + (e.order[Math.min(e.order.length - 1, i)] + 0.5) * w, 0.5);
          }
        } else {
          mem = [];
          if (e.mode === 'swap' && !e.warn) {
          }
          if (e.mode === 'swap')
            for (const q of [e.l, e.r]) {
              const back = e.k2 % 2,
                v = (q === e.l ? 1 : -1) * (back ? -1 : 1);
              const dd = (p.x - q.x) * v;
              if (q.y < F + 2 && e.mt > 0.75 / (e.phase ? 1.2 : 1) && dd > 0 && dd < 5.2) jump();
              if (!p.ground) o.jump = p.vy > 4;
            }
          else if (e.mode === 'merge') {
            go(p.x < mid ? mid - 5 : mid + 5);
          }
        }
      }
      if (s.shots.some(q => !q.ref && Math.hypot(q.x - p.x, q.y - p.y - 0.6) < 2.2) && p.spinCd <= 0) o.spinP = 1;
    }
    s.jumpHeld = o.jump;
    const hp = p.hp;
    s.step(o);
    if (s.events.some(q => q.type === 'hurt')) {
      hits++;
      by[e.mode] = (by[e.mode] ?? 0) + 1;
    }
    if (e.dead) return { win: true, sec: t / 60, hits, by, hp: e.hp };
    if (s.p.state === 'dead') return { win: false, sec: t / 60, hits, by, hp: e.hp };
  }
  return { win: false, sec: t / 60, hits, by, hp: e.hp, on: e.on };
}
export const SET: [string, string, [number, number], any, number][] = [
  ['grip', 'lift', [50, 3], {}, 4],
  ['sorter', 'belt', [32, 20], {}, 4],
  ['fan', 'coolant', [76, 3], { rew: 0 }, 4],
  ['dub', 'arena', [30, 3], { rew: 0 }, 4],
  ['shredder', 'tunnel', [59, 3], { dash: 1 }, 5],
  ['tension', 'winder', [34, 3], { dash: 1 }, 5],
  ['keeper', 'mold', [26, 3], { dash: 1 }, 5],
  ['meter', 'hall', [32, 3], { dash: 1 }, 5],
  ['fader', 'console', [22, 3], { rew: 1, dash: 1, pause: 1 }, 5],
  ['stereo', 'twin', [20, 3], { dash: 1 }, 5],
  ['projector', 'dish', [15, 3], { dash: 1 }, 5],
  ['ladle', 'furnace', [18, 3], { dash: 1, dbl: 1 }, 6],
];
if (process.argv[1].endsWith('minis.ts'))
  for (const [k, room, at, ab, c] of SET) {
    const only = process.argv[2];
    if (only && only !== k) continue;
    for (const sk of [0, 1]) {
      const R = [...Array(8)].map((_, i) => fight(k, room, at, ab, sk, i, c));
      const by: any = {};
      R.forEach(q => {
        for (const m in q.by) by[m] = (by[m] ?? 0) + q.by[m];
      });
      console.log(
        k,
        sk ? '아는 봇' : '모르는 봇',
        '승',
        R.filter(q => q.win).length + '/8',
        '평균',
        (R.reduce((a, q) => a + q.sec, 0) / 8).toFixed(0) + '초',
        '피격',
        (R.reduce((a, q) => a + q.hits, 0) / 8).toFixed(1),
        '남은hp',
        R.map(q => q.hp).join(','),
        JSON.stringify(by),
      );
    }
  }
