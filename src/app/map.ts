/** 지도 그리기. 외벽에서 방송국을 보고 나면(녹음 6) 카세트 껍데기가 드러난다. */
import { ABILITIES } from '../abilities/index.ts';
import type { Sim } from '../engine/sim.ts';
import type { AbilityId, Need } from '../engine/types.ts';
import { LINKS, POWER } from '../world/map.ts';
import { ZONES } from '../zones/index.ts';

const FONT = 'Galmuri11, sans-serif';

export function drawMap(c: HTMLCanvasElement, sim: Sim, outside: boolean) {
  const g = c.getContext('2d')!,
    { width: w, height: h } = c,
    s = sim.save,
    W = sim.W;
  const k = Math.min((w - 90) / W.W, (h - 130) / W.H),
    ox = (w - W.W * k) / 2,
    oy = h - (h - 40 - W.H * k) / 2 - (outside ? 10 : 20);
  const X = (x: number) => ox + x * k,
    Y = (y: number) => oy - y * k;
  const text = (t: string, x: number, y: number, size: number, col: string, max?: number) => {
    g.font = `${size}px ${FONT}`;
    g.fillStyle = col;
    g.textAlign = 'center';
    g.fillText(t, x, y, max);
  };

  g.fillStyle = '#140c08';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,178,60,.08)';
  g.lineWidth = 1;
  g.beginPath();
  for (let x = 0; x < w; x += 28) {
    g.moveTo(x, 0);
    g.lineTo(x, h);
  }
  for (let y = 0; y < h; y += 28) {
    g.moveTo(0, y);
    g.lineTo(w, y);
  }
  g.stroke();
  if (outside) shell(g, w, h);

  const known = new Set<string>(); // 가 보지는 않았지만 문 너머에 있는 방
  for (const l of LINKS) {
    if (s.visited[l.a]) known.add(l.b);
    if (s.visited[l.b]) known.add(l.a);
  }
  for (const r of W.list) {
    const seen = s.visited[r.id];
    if (!seen && !known.has(r.id)) continue;
    const x = X(r.x) + 2,
      y = Y(r.y + r.H) + 2,
      rw = r.W * k - 4,
      rh = r.H * k - 4,
      mx = x + rw / 2;
    if (!seen) {
      g.setLineDash([5, 5]);
      g.strokeStyle = 'rgba(255,233,196,.32)';
      g.strokeRect(x, y, rw, rh);
      g.setLineDash([]);
      text('?', mx, y + rh / 2 + 6, 17, 'rgba(255,233,196,.45)');
      continue;
    }
    g.globalAlpha = r.gray ? 0.38 : 0.85;
    g.fillStyle = ZONES[r.zone].mapColor;
    g.fillRect(x, y, rw, rh);
    g.globalAlpha = 1;
    g.lineWidth = 2;
    g.strokeStyle = r === sim.room ? '#fff' : 'rgba(255,233,196,.75)';
    g.strokeRect(x, y, rw, rh);
    text(r.name, mx, y + 15, 12, '#fff4da', rw - 4);
    const crates = r.ents.filter(e => e.type === 'crate' && !sim.got(e.id)).length,
      items = r.ents.some(
        e => ['log', 'cell', 'spool', 'scarf', 'track', 'parcel', 'mod'].includes(e.type) && !sim.got(e.id) && !sim.hidden(e),
      );
    if (rh > 32 && (crates || items))
      text(
        [crates ? `상자 ${crates}` : '', items ? '?' : ''].filter(Boolean).join(' · '),
        mx,
        y + rh - 7,
        11,
        'rgba(255,244,218,.85)',
        rw - 4,
      );
    if (r.ents.some(e => e.type === 'deck')) {
      g.fillStyle = '#6dffb0';
      g.beginPath();
      g.moveTo(x + 5, y + rh - 14);
      g.lineTo(x + 14, y + rh - 9);
      g.lineTo(x + 5, y + rh - 4);
      g.fill();
    }
  }
  // 문. 아직 못 여는 문은 필요한 능력의 색으로
  const color = (n: Need) => (n === 'null' ? '#ffffff' : n in POWER ? '#ff5a3c' : ABILITIES[n as AbilityId].col);
  for (const l of LINKS) {
    if (!s.visited[l.a] && !s.visited[l.b]) continue;
    const a = W.rooms[l.a],
      b = W.rooms[l.b],
      shut = l.need.find(n => !sim.passes(n));
    g.fillStyle = shut ? color(shut) : '#ffe9c4';
    if (l.kind === 'side') g.fillRect(X(b.x) - 4, Y(a.y + l.at + 4) - 1, 8, 4 * k + 2);
    else g.fillRect(X(a.x + l.at) - 1, Y(b.y) - 4, 4 * k + 2, 8);
  }
  // 화물 수신기: 남은 상자는 점, 소포는 네모, 금 간 벽은 가위표
  if (s.up.lens)
    for (const r of W.list) {
      if (!s.visited[r.id]) continue;
      for (const e of r.ents) {
        if (sim.got(e.id)) continue;
        const x = X(e.x + 0.5),
          y = Y(e.y + 0.5);
        if (e.type === 'crate') {
          g.fillStyle = 'rgba(255,244,218,.75)';
          g.fillRect(x - 1, y - 1, 2.4, 2.4);
        } else if (e.type === 'parcel') {
          g.fillStyle = '#ffcf5a';
          g.fillRect(x - 4, y - 4, 8, 8);
        } else if (e.type === 'rubble') {
          g.strokeStyle = '#ff8a6a';
          g.lineWidth = 2;
          g.beginPath();
          for (const d of [-1, 1]) {
            g.moveTo(x - 4, y - 4 * d);
            g.lineTo(x + 4, y + 4 * d);
          }
          g.stroke();
        }
      }
    }
  g.fillStyle = '#fff';
  g.strokeStyle = '#140c08';
  g.beginPath();
  g.arc(X(sim.p.x), Y(sim.p.y + 0.6), 5, 0, 7);
  g.fill();
  g.stroke();
  g.strokeStyle = '#fff';
  g.beginPath();
  g.arc(X(sim.p.x), Y(sim.p.y + 0.6), 10, 0, 7);
  g.stroke();
}
function shell(g: CanvasRenderingContext2D, w: number, h: number) {
  g.save();
  g.lineWidth = 5;
  g.strokeStyle = g.fillStyle = '#ffb23c';
  g.beginPath();
  g.roundRect(12, 10, w - 24, h - 20, 34);
  g.stroke();
  g.lineWidth = 3;
  g.globalAlpha = 0.7;
  g.strokeRect(34, 26, w - 68, 34);
  g.beginPath();
  g.moveTo(w * 0.22, h - 10);
  g.lineTo(w * 0.25, h - 34);
  g.lineTo(w * 0.75, h - 34);
  g.lineTo(w * 0.78, h - 10);
  for (const x of [w * 0.33, w * 0.67])
    for (const r of [118, 40]) {
      g.moveTo(x + r, h / 2);
      g.arc(x, h / 2, r, 0, 7);
    }
  g.stroke();
  g.globalAlpha = 1;
  g.font = '20px Michroma, sans-serif';
  g.textAlign = 'left';
  g.fillText('A', 48, 50);
  g.textAlign = 'right';
  g.fillText('C-90', w - 48, 50);
  g.restore();
}
