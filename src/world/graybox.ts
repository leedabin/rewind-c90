/**
 * 회색 방: 문 위치만으로 걸어 다닐 수 있는 임시 지형을 만든다.
 * 방을 제대로 만들 때는 rooms.ts에서 gray를 지우고 지형을 직접 적는다.
 */
import type { Door, Rect, RoomDef } from '../engine/types.ts';

const STEP = 3; // 기본 점프로 오를 수 있는 높이

/** cx를 중심으로 좌우를 번갈아 밟으며 from에서 to 바로 아래까지 오르는 발판 */
function stairs(cx: number, from: number, to: number, W: number): Rect[] {
  const out: Rect[] = [];
  for (let s = from + STEP, i = 0; s < to; s += STEP, i++) {
    const x = Math.max(1, Math.min(W - 5, Math.round(cx + (i % 2 ? 3 : -3) - 2)));
    out.push([x, s - 1, 4, 1]);
  }
  return out;
}

export function graybox(
  d: RoomDef,
  doors: (Door & { lx: number; ly: number })[],
  W: number,
  H: number,
): Pick<RoomDef, 'solids' | 'oneway'> {
  const solids: Rect[] = [
    [0, 0, W, 3],
    [0, H - 3, W, 3],
    [0, 0, 1, H],
    [W - 1, 0, 1, H],
  ];
  const oneway: Rect[] = [];
  const busy: [number, number][] = [];
  for (const o of doors) {
    const cx = o.side === 'L' ? 10 : o.side === 'R' ? W - 10 : o.lx + 2;
    if (o.side === 'D') {
      busy.push([o.lx - 3, o.lx + 7]);
      continue;
    }
    if (o.side !== 'U' && o.ly > 3) solids.push([o.side === 'L' ? 0 : W - 7, o.ly - 1, 7, 1]);
    const top = o.side === 'U' ? H - 2 : o.ly;
    if (top > 3) oneway.push(...stairs(cx, 3, top, W));
    busy.push([cx - 7, cx + 7]);
  }
  // 중간보스의 싸움터는 평평하게 비워 둔다
  for (const [t, , , o] of d.ents ?? []) if (t === 'mini') busy.push([(o!.x1 as number) - 4, (o!.x2 as number) + 4]);
  for (const [t, x] of d.ents ?? []) if (t === 'deck' || t === 'ability') busy.push([x - 3, x + 5]);
  // 남는 바닥에 낮은 상자 지형을 둔다. 크기를 가늠하는 용도다
  for (let x = 14; x < W - 16; x += 11) if (!busy.some(([a, b]) => x + 5 > a && x < b)) solids.push([x, 3, 5, 1 + ((x * 7) % 3)]);
  return { solids, oneway };
}
