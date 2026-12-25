/**
 * 규칙을 돌려 지문을 낸다. 화면 없이, 정해진 난수로 모든 방의 모든 물체 곁에서 이것저것 눌러 본다.
 * 직접 부르지 않고 same.ts가 두 판을 견줄 때 쓴다: node trace.ts <소스가 있는 폴더>
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = pathToFileURL(process.argv[2] + '/').href;
/** 파일이 옮겨 다녀도 옛 판을 읽을 수 있게, 있었던 자리를 차례로 찾는다 */
const load = async <T>(...at: string[]): Promise<T> => import(root + at.find(f => existsSync(new URL(root + f)))!);
const { Sim } = await load<typeof import('../src/game/sim.ts')>('src/game/sim.ts', 'src/engine/sim.ts'),
  { startMini, hitMini } = await load<typeof import('../src/zones/minis/rules.ts')>('src/zones/minis/rules.ts', 'src/engine/mini.ts');
/** 중간보스와 보스가 함께 갖는 것 */
type Fighter = { x: number; y: number; x1: number; x2: number; f?: number; type: string; mode: string; hp: number; dead: boolean };
let fought = 0;

/** 씨앗이 같으면 늘 같은 순서로 나오는 난수 */
const dice = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2 ** 32;
};
const plain = (d: object) =>
  JSON.stringify(Object.fromEntries(Object.entries(d).sort(([a], [b]) => (a < b ? -1 : 1))), (k, v) =>
    k === 'room' && v?.id ? v.id : typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v,
  );
const KIT = [
  { abil: {}, songs: [] },
  { abil: { rew: 1, dash: 1 }, songs: ['up', 'echo'] },
  { abil: { rew: 1, dash: 1, dbl: 1, wire: 1 }, songs: ['bass', 'magnet', 'cancel'] },
  { abil: { rew: 1, dash: 1, pause: 1 }, songs: [] },
  // 곡마다 한 번씩 타이틀곡이 되어 자주 터진다
  ...(['up', 'bass', 'magnet', 'cancel', 'echo', 'lull', 'blank'] as const).map(k => ({ abil: { rew: 1, dash: 1 }, songs: [k] })),
];
const out: Record<string, string> = {},
  seenEvents = new Set<string>();
for (const id of Object.keys(new Sim().W.rooms)) {
  const h = createHash('sha1');
  // 뒤쪽 묶음은 방을 번갈아 맡는다
  for (let kit = 0; kit < KIT.length; kit++) {
    if (kit > 3 && (kit + Object.keys(out).length) % 3) continue;
    const sim = new Sim(),
      r = sim.W.rooms[id],
      rnd = dice(id.length * 7919 + id.charCodeAt(0) * 31 + kit);
    Object.assign(sim.save.abil, KIT[kit].abil);
    if (KIT[kit].songs.length) {
      sim.save.mods.mixer = 1;
      Object.assign(sim.save.mix, { order: [...KIT[kit].songs], cap: 90 });
    }
    sim.room = r;
    sim.resetRoom(r);
    // 물체마다 그 곁에 서서 잠깐씩 논다. 앞에서 벌인 일은 다음 물체까지 이어진다
    for (const e of [...r.ents]) {
      if (e.x < r.x || e.x > r.x + r.W) continue;
      sim.room = r;
      Object.assign(sim.p, {
        x: e.x + (rnd() - 0.5) * 3,
        y: e.y + 0.1 + rnd() * 1.5,
        vx: 0,
        vy: 0,
        state: 'play',
        hp: 3,
        tape: 100,
        on: null,
        hook: null,
      });
      sim.p.safe = [r.doors[0].at[0], r.doors[0].at[1]];
      let inp: Record<string, number> = {};
      for (let i = 0; i < 110; i++) {
        if (i % 9 === 0) {
          const a = rnd(),
            b = rnd();
          inp = { r: +(a < 0.4), l: +(a > 0.6), d: +(b > 0.93), jump: +(b < 0.45), rew: +(b > 0.86 && b < 0.93) };
          Object.assign(inp, {
            jumpP: +(b < 0.35),
            spinP: +(rnd() < 0.5),
            dashP: +(rnd() < 0.15),
            dropP: +(rnd() < (kit > 3 ? 0.4 : 0.05)),
            useP: +(rnd() < 0.1),
          });
        } else inp = { ...inp, jumpP: 0, spinP: 0, dashP: 0, dropP: 0, useP: 0 };
        if (rnd() < (kit > 2 ? 0.05 : 0.004)) sim.flow = 100;
        sim.jumpHeld = inp.jump;
        sim.step(inp);
        const p = sim.p;
        h.update(`${p.x.toFixed(5)},${p.y.toFixed(5)},${p.hp},${p.state},${p.tape.toFixed(3)},${sim.flow.toFixed(3)};`);
        for (const v of sim.events) {
          seenEvents.add(v.type);
          h.update(plain(v));
        }
      }
    }
    h.update(plain(sim.save));
  }
  // 싸움이 있는 방은 1분 넘게 맞붙는다. 지지 않게 버티면서 가끔 때려 체력 단계까지 넘긴다
  {
    const sim = new Sim(),
      r = sim.W.rooms[id],
      foe = r.ents.find(e => e.type === 'mini' || e.type === 'boss') as Fighter | undefined,
      rnd = dice(id.length * 104729);
    if (foe) {
      Object.assign(sim.save.abil, { rew: 1, dash: 1, dbl: 1 });
      sim.room = r;
      sim.resetRoom(r);
      const mid = r.x + (foe.x1 + foe.x2) / 2;
      Object.assign(sim.p, { x: mid, y: r.y + (foe.f ?? 3), safe: [mid, r.y + (foe.f ?? 3)] });
      if (foe.type === 'mini') startMini(sim, foe as never);
      let inp: Record<string, number> = {};
      for (let i = 0; i < 4200 && !foe.dead; i++) {
        if (i % 12 === 0) {
          const a = rnd();
          inp = { r: +(a < 0.4), l: +(a > 0.6), jump: +(rnd() < 0.4), spinP: +(rnd() < 0.4), dashP: +(rnd() < 0.1) };
          inp.jumpP = inp.jump;
        } else inp = { ...inp, jumpP: 0, spinP: 0, dashP: 0 };
        sim.p.hp = 4;
        if (i % 3 === 0) sim.p.inv = Math.max(sim.p.inv, 0.02);
        sim.step(inp);
        h.update(`${sim.p.x.toFixed(5)},${sim.p.y.toFixed(5)},${foe.x.toFixed(4)},${foe.y.toFixed(4)},${foe.mode},${foe.hp};`);
        for (const v of sim.events) {
          seenEvents.add(v.type);
          h.update(plain(v));
        }
        if (i > 1500 && i % 160 === 0 && foe.type === 'mini') hitMini(sim, foe as never, 2);
      }
      fought += +!!foe.dead;
    }
  }
  out[id] = h.digest('hex').slice(0, 12);
}
console.log(JSON.stringify({ rooms: out, events: [...seenEvents].sort(), fought }));
