// 조작 안내 아이콘. 게임패드가 연결되면 키보드 키 대신 패드 버튼을 그린다. (화면 UI와 게임 속 표지판이 함께 쓴다)
export const G = { pad: false };
/** 키와 버튼의 이름. 설정을 바꾸면 setBinds가 다시 채운다 */
const CODE: Record<string, string> = {
  ArrowLeft: '←',
  ArrowRight: '→',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ShiftLeft: 'Shift',
  ShiftRight: 'Shift',
  ControlLeft: 'Ctrl',
  AltLeft: 'Alt',
  Escape: 'Esc',
  Comma: ',',
  Period: '.',
  Slash: '/',
  Semicolon: ';',
  Quote: "'",
  BracketLeft: '[',
  BracketRight: ']',
};
export const codeName = (c: string) => CODE[c] ?? c.replace(/^(Key|Digit)/, '').replace(/^Numpad/, 'Num ');
export const PADNAME = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'view', 'menu', 'L3', 'R3', 'dup', 'ddown', 'dleft', 'dright'];
export function setBinds(keys: Record<string, string[]>, pads: Record<string, number[]>) {
  for (const k in keys) KEY[k] = [codeName(keys[k][0])];
  for (const k in pads) PAD[k] = PADNAME[pads[k][0]] ?? 'menu';
}
const KEY: Record<string, string[]> = {
  move: ['←', '→'],
  jump: ['Space'],
  spin: ['X'],
  dash: ['C'],
  rew: ['V'],
  drop: ['F'],
  up: ['↑'],
  down: ['↓'],
  map: ['M'],
  pause: ['Esc'],
  arc: ['I'],
};
const PAD: Record<string, string> = {
  move: 'stick',
  jump: 'A',
  spin: 'X',
  dash: 'B',
  rew: 'Y',
  drop: 'LB',
  up: 'dup',
  down: 'ddown',
  map: 'view',
  pause: 'menu',
  arc: 'menu',
};
const COL: Record<string, string[]> = { A: ['#4fae5a', '#fff'], B: ['#d8473a', '#fff'], X: ['#3d7fd0', '#fff'], Y: ['#efb733', '#2a1a17'] };
export const NAME: Record<string, string> = {
  LB: 'LB 버튼',
  RB: 'RB 버튼',
  LT: 'LT 버튼',
  RT: 'RT 버튼',
  L3: '왼쪽 스틱 누르기',
  R3: '오른쪽 스틱 누르기',
  stick: '왼쪽 스틱',
  dup: '십자키 위',
  ddown: '십자키 아래',
  view: 'View 버튼',
  menu: 'Menu 버튼',
};
const SHOULDER = ['LB', 'RB', 'LT', 'RT', 'L3', 'R3'];
const cross = 'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z';
const svg = k => {
  const c = COL[k];
  let i;
  if (c)
    i = `<circle cx="12" cy="12" r="11" fill="${c[0]}"/><circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/><text x="12" y="16.8" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="${c[1]}">${k}</text>`;
  else if (SHOULDER.includes(k))
    i =
      '<rect x="1" y="5" width="22" height="14" rx="6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.4"/><text x="12" y="16" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="10.5" fill="#ffb23c">' +
      k +
      '</text>';
  else if (k === 'stick')
    i =
      '<circle cx="12" cy="12" r="10.6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><circle cx="12" cy="12" r="6" fill="#efe3c6"/><path d="M5 9l-3 3 3 3zM19 9l3 3-3 3z" fill="#e7ab3c"/>';
  else if (k === 'dup' || k === 'ddown')
    i = `<path d="${cross}" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><path d="${k === 'dup' ? 'M12 3.4l2.4 4.2H9.6z' : 'M12 20.6l2.4-4.2H9.6z'}" fill="#ffb23c"/>`;
  else if (k === 'view')
    i =
      '<circle cx="12" cy="12" r="10.6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><path d="M7 7h7v7H7z" fill="none" stroke="#efe3c6" stroke-width="1.6"/><path d="M10 10h7v7h-7z" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.6"/>';
  else
    i =
      '<circle cx="12" cy="12" r="10.6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><path d="M7 8.5h10M7 12h10M7 15.5h10" stroke="#efe3c6" stroke-width="1.8"/>';
  return `<svg class="pb" viewBox="0 0 24 24" role="img" aria-label="${NAME[k] || k + ' 버튼'}">${i}</svg>`;
};
const inner = a => (G.pad ? svg(PAD[a]) : KEY[a].map(k => `<kbd>${k}</kbd>`).join(''));
/** 특정 버튼 하나의 아이콘. 키 설정 화면이 쓴다 */
export const padIcon = (n: number) => svg(PADNAME[n] ?? 'menu');
export const kg = (a, x = '') => `<span class="kg" data-k="${a}">${inner(a)}</span>${x}`;
export const refresh = () =>
  document.querySelectorAll<HTMLElement>('[data-k]').forEach(e => {
    e.innerHTML = inner(e.dataset.k);
  });
// ---- 캔버스(표지판)용. s는 글자 크기
function drawOne(g, a, pad, x, y, s, col, bg) {
  const R = s * 0.56;
  g.save();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (!pad) {
    let w = 0;
    for (const k of KEY[a]) {
      g.font = `${(s * 0.74) | 0}px Galmuri11, sans-serif`;
      const q = Math.max(s * 1.06, g.measureText(k).width + s * 0.5);
      if (x !== null) {
        g.fillStyle = col;
        g.beginPath();
        g.roundRect(x + w, y - s * 0.56, q, s * 1.12, s * 0.2);
        g.fill();
        g.fillStyle = bg;
        g.fillText(k, x + w + q / 2, y + s * 0.03);
      }
      w += q + s * 0.14;
    }
    g.restore();
    return w - s * 0.14;
  }
  const k = PAD[a],
    c = COL[k],
    cx = x + R;
  if (x !== null) {
    if (SHOULDER.includes(k)) {
      g.fillStyle = col;
      g.beginPath();
      g.roundRect(x, y - R * 0.7, R * 2, R * 1.4, R * 0.5);
      g.fill();
      g.fillStyle = bg;
      g.font = `700 ${(s * 0.56) | 0}px Arial, sans-serif`;
      g.fillText(k, cx, y + s * 0.04);
    } else if (k === 'dup' || k === 'ddown') {
      const t = R * 0.36;
      g.fillStyle = col;
      g.fillRect(cx - t, y - R, t * 2, R * 2);
      g.fillRect(cx - R, y - t, R * 2, t * 2);
      g.fillStyle = bg;
      const d = k === 'dup' ? -1 : 1;
      g.beginPath();
      g.moveTo(cx, y + d * R * 0.86);
      g.lineTo(cx + t * 0.72, y + d * R * 0.42);
      g.lineTo(cx - t * 0.72, y + d * R * 0.42);
      g.fill();
    } else {
      g.fillStyle = c ? c[0] : col;
      g.beginPath();
      g.arc(cx, y, R, 0, 7);
      g.fill();
      if (c) {
        g.strokeStyle = 'rgba(255,255,255,.7)';
        g.lineWidth = s * 0.06;
        g.beginPath();
        g.arc(cx, y, R * 0.9, 0, 7);
        g.stroke();
        g.fillStyle = c[1];
        g.font = `700 ${(s * 0.8) | 0}px Arial, sans-serif`;
        g.fillText(k, cx, y + s * 0.04);
      } else if (k === 'stick') {
        g.fillStyle = bg;
        g.beginPath();
        g.arc(cx, y, R * 0.5, 0, 7);
        g.fill();
        for (const d of [-1, 1]) {
          g.beginPath();
          g.moveTo(cx + d * R * 0.92, y);
          g.lineTo(cx + d * R * 0.66, y - R * 0.24);
          g.lineTo(cx + d * R * 0.66, y + R * 0.24);
          g.fill();
        }
      }
    }
  }
  g.restore();
  return R * 2;
}
export function drawLine(g, line, pad, cx, y, s, col, bg) {
  // '{jump} 점프' 같은 줄을 가운데 정렬로 그린다. cx가 null이면 폭만 잰다
  const parts = line.split(/(\{\w+\})/).filter(Boolean),
    font = () => {
      g.font = `${s}px Galmuri11, sans-serif`;
    };
  const W = parts.map(p => {
      if (p[0] === '{') return drawOne(g, p.slice(1, -1), pad, null, y, s, col, bg);
      font();
      return g.measureText(p).width;
    }),
    T = W.reduce((a, b) => a + b, 0);
  if (cx === null) return T;
  let x = cx - T / 2;
  parts.forEach((p, i) => {
    if (p[0] === '{') drawOne(g, p.slice(1, -1), pad, x, y, s, col, bg);
    else {
      font();
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillStyle = col;
      g.fillText(p, x, y);
    }
    x += W[i];
  });
  return T;
}
