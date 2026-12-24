/** 방 정의와 지도를 합쳐 실제 타일 세계를 만든다. */
import { CH, CW, T } from '../engine/constants.ts';
import type { Door, Ent, EntDef, Need, Rect, Room, World } from '../engine/types.ts';
import { ZONES } from '../zones/index.ts';
import { graybox } from './graybox.ts';
import { LINKS, PLACE } from './map.ts';

/** 중요한 물건은 위치와 상관없는 이름을 갖는다. 옮겨도 저장이 어긋나지 않는다. */
export function entId(room: string, [type, x, y, o = {}]: EntDef): string {
  switch (type) {
    case 'log':
    case 'parcel':
      return `${type}:${o.n}`;
    case 'mini':
      return `mini:${o.k}`;
    case 'track':
    case 'mod':
      return `${type}:${o.k}`;
    case 'cell':
    case 'spool':
    case 'scarf':
      return `${type}:${o.key}`;
    case 'breaker':
      return `breaker:${room}`;
    case 'ability':
      return `ability:${o.a}`;
    default:
      return `${room}:${type}@${x},${y}`;
  }
}

type LocalDoor = Door & { lx: number; ly: number };

export function buildWorld(): World {
  const defs = Object.values(ZONES).flatMap(z => z.rooms.map(r => ({ zone: z.id, d: r })));
  let cw = 0,
    ch = 0;
  for (const { d } of defs) {
    const at = PLACE[d.id];
    if (!at) throw new Error(`map.ts에 ${d.id}의 위치가 없다`);
    cw = Math.max(cw, at[0] + d.size[0]);
    ch = Math.max(ch, at[1] + d.size[1]);
  }
  const W = cw * CW,
    H = ch * CH;
  const tiles = new Uint8Array(W * H).fill(T.SOLID);
  const cells: (Room | undefined)[] = new Array(cw * ch);
  const put = (v: number, x: number, y: number, w: number, h: number) => {
    for (let j = Math.max(0, y); j < Math.min(H, y + h); j++)
      for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) tiles[j * W + i] = v;
  };
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= W || y >= H ? T.SOLID : tiles[(y | 0) * W + (x | 0)]);

  const rooms: Record<string, Room> = {},
    doors: Record<string, LocalDoor[]> = {};
  for (const { zone, d } of defs) {
    const [cx, cy] = PLACE[d.id];
    const r: Room = {
      id: d.id,
      name: d.name,
      zone,
      gray: !!d.gray,
      gravity: d.gravity ?? 1,
      x: cx * CW,
      y: cy * CH,
      W: d.size[0] * CW,
      H: d.size[1] * CH,
      ents: [],
      reels: [],
      doors: [],
      windows: d.windows ?? [],
    };
    for (let j = 0; j < d.size[1]; j++)
      for (let i = 0; i < d.size[0]; i++) {
        const k = (cy + j) * cw + cx + i;
        if (cells[k]) throw new Error(`${d.id}와 ${cells[k]!.id}가 겹친다`);
        cells[k] = r;
      }
    rooms[d.id] = r;
    doors[d.id] = [];
  }
  for (const l of LINKS) {
    const a = rooms[l.a],
      b = rooms[l.b],
      need = l.need.at(-1);
    const add = (r: Room, to: Room, side: Door['side'], lx: number, ly: number, ax: number, ay: number) =>
      doors[r.id].push({ to: to.id, side, need, lx, ly, at: [ax, ay] });
    if (l.kind === 'side') {
      if (a.x + a.W !== b.x) throw new Error(`${l.a}와 ${l.b}는 옆으로 붙어 있지 않다`);
      const y = a.y + l.at;
      if (y < b.y || y >= b.y + b.H) throw new Error(`${l.a}-${l.b} 문이 ${l.b} 밖에 있다`);
      add(a, b, 'R', a.W, l.at, b.x - 2.5, y);
      add(b, a, 'L', 0, y - b.y, b.x + 2.5, y);
    } else {
      if (a.y + a.H !== b.y) throw new Error(`${l.a}와 ${l.b}는 위아래로 붙어 있지 않다`);
      const x = a.x + l.at;
      if (x < b.x || x + 4 > b.x + b.W) throw new Error(`${l.a}-${l.b} 통로가 ${l.b} 밖에 있다`);
      add(a, b, 'U', l.at, a.H, x + 2, b.y - 2);
      add(b, a, 'D', x - b.x, 0, x + 2, b.y + 3);
    }
  }

  for (const { d: raw } of defs) {
    const r = rooms[raw.id],
      d = raw.gray ? { ...raw, ...graybox(raw, doors[raw.id], r.W, r.H) } : raw;
    const P = (v: number, a?: Rect[]) => a?.forEach(([x, y, w, h]) => put(v, r.x + x, r.y + y, w, h));
    put(T.AIR, r.x, r.y, r.W, r.H);
    P(T.SOLID, d.solids);
    P(T.AIR, d.carve);
    P(T.SPIKE_U, d.spikesU);
    P(T.SPIKE_D, d.spikesD);
    P(T.SOLID, d.solids2);
    P(T.CONV_R, d.convR);
    P(T.CONV_L, d.convL);
    P(T.ONEWAY, d.oneway);
    P(T.NOISE, d.noise);
    for (const def of d.ents ?? []) {
      const [type, x, y, o = {}] = def,
        e = { ...o, type, x: r.x + x, y: r.y + y, id: entId(r.id, def) } as Ent;
      if (type === 'mover' || (type === 'hook' && e.per)) {
        e.x2 += r.x;
        e.y2 += r.y;
      }
      r.ents.push(e);
    }
    for (const [x, y, n, dx, dy] of d.reels ?? [])
      for (let i = 0; i < n; i++) r.reels.push({ id: `${r.id}:reel@${x},${y}#${i}`, x: r.x + x + i * dx + 0.3, y: r.y + y + i * dy });
    r.doors = doors[r.id].map(({ to, side, at: p, need }) => ({ to, side, at: p, need }));
  }

  const gate = (r: Room, need: Need, pair: string, x: number, y: number, w: number, h: number) =>
    r.ents.push({ type: 'gate', need, pair, x, y, w, h, id: `${r.id}:gate:${need}@${x},${y}`, room: r } as unknown as Ent);
  for (const l of LINKS) {
    const a = rooms[l.a],
      b = rooms[l.b];
    if (l.kind === 'side') {
      const X = b.x,
        y = a.y + l.at;
      put(T.AIR, X - 2, y, 4, 4);
      l.need.forEach((n, i) => {
        if (n === 'dash') return put(T.NOISE, X - 1, y, 1, 4);
        gate(a, n, l.a + '-' + l.b, X - 1 - i, y, 1, 4);
        gate(b, n, l.a + '-' + l.b, X + i, y, 1, 4);
      });
    } else {
      const x = a.x + l.at,
        Y = b.y;
      put(T.AIR, x, Y - 3, 4, 6);
      for (const j of [-3, -1, 2]) put(T.ONEWAY, x, Y + j, 4, 1);
      for (const n of l.need) {
        gate(a, n, l.a + '-' + l.b, x, Y - 2, 4, 1);
        gate(b, n, l.a + '-' + l.b, x, Y + 1, 4, 1);
      }
    }
  }
  return {
    W,
    H,
    tiles,
    rooms,
    list: defs.map(q => rooms[q.d.id]),
    at,
    roomAt: (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? undefined : cells[Math.floor(y / CH) * cw + Math.floor(x / CW)]),
  };
}
