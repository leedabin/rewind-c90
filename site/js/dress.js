// 구역별 무대 장치. 같은 소품을 두 구역에서 쓰지 않는다: 스크린샷 한 장으로 어디인지 알 수 있어야 한다
import * as THREE from 'three';
import { Builder, MAT, mesh, tex, canvas } from './kit.js';
import { deckReel } from './actors.js';
const TAU = Math.PI * 2;
// 굵은 선 하나 (케이블, 버팀줄)
const line = (b, x0, y0, x1, y1, z, t, c) => { const a = Math.atan2(y1 - y0, x1 - x0), ox = -Math.sin(a) * t, oy = Math.cos(a) * t; b.quad([x0 - ox, y0 - oy, z], [x1 - ox, y1 - oy, z], [x1 + ox, y1 + oy, z], [x0 + ox, y0 + oy, z], c); };
const sag = (b, x, y, w, d, z, c, t = .05) => { let px = x, py = y; for (let k = 1; k <= 12; k++) { const u = k / 12, nx = x + w * u, ny = y - Math.sin(u * Math.PI) * d; line(b, px, py, nx, ny, z, t, c); px = nx; py = ny; } };
const fill = (o, w0, fn) => { for (const [a, b, y] of o.floors) for (let x = a + .5 + o.R(); x < b - 2.2;) { if (!o.clear(x, y, w0)) { x += 1; continue; } x += fn(x, y, b - x) + .4 + o.R() * 1.6; } };

// ---------- 1 하역 갑판: 화물 컨테이너, 천장 크레인, 매달린 짐
const dock = o => {
  const { R, X0, X1, Y1, r, lit, met, dec, dq, col, P } = o;
  fill(o, 5, (x, y, left) => {
    if (R() < .25 || left < 5.4) { lit.box(x + .8, y + .5, -3, 1.4, 1, 1.2, '#b98a4e', .06); lit.box(x + .8, y + .5, -2.38, 1.44, .16, .04, '#5a3828', .01); if (R() < .6) lit.box(x + .9, y + 1.35, -3.1, 1, .7, 1, '#cbb48a', .05); return 1.6; }
    const n = 1 + (R() * 2.4 | 0), cs = ['#c9502a', '#d99a2e', '#1f8a83', '#8c3a2b', '#b7a27a']; for (let i = 0; i < n; i++) { const ox = (R() - .5) * .8, c = cs[R() * 5 | 0], yy = y + i * 2.35; if (o.S(Math.floor(x + 2), Math.floor(yy + 2.5))) break; lit.box(x + 2.4 + ox, yy + 1.15, -3.2, 4.7, 2.3, 1.9, c, .08); for (let k = 0; k < 9; k++) lit.box(x + .4 + ox + k * .5, yy + 1.15, -2.23, .2, 1.9, .08, col(c, '#1c0f0a', .22), .02); if (R() < .55) dq(dec, 'cargo', x + 1.4 + ox, yy + .5, -2.17, 2, 1.35); } return 5;
  });
  const ry = Y1 - 3.45; lit.box(X0 + r.W / 2, ry, -2.6, r.W - 2, .36, .5, '#d99a2e', .04); lit.box(X0 + r.W / 2, ry - .28, -2.6, r.W - 2, .12, .7, '#5a3828', .02); // 천장 레일
  for (let x = X0 + 6 + R() * 3; x < X1 - 5; x += 9 + R() * 5) { const l = 1.6 + R() * 2, y = ry - .4 - l; if (o.S(Math.floor(x), Math.floor(y - 1.8)) || o.S(Math.floor(x), Math.floor(y))) continue; lit.box(x, ry - .3, -2.6, 1.5, .5, 1, '#3a2620', .06); met.cyl(x, ry - .4 - l / 2, -2.6, .05, l, 'y', '#8d8073', 6); lit.box(x, y - .1, -2.6, .5, .4, .4, '#e2622b', .05); if (R() < .65) { lit.box(x, y - 1.1, -2.6, 1.9, 1.35, 1.2, ['#e6d6b2', '#1f8a83', '#c9502a'][R() * 3 | 0], .08); dq(dec, 'cassette', x - .8, y - 1.65, -1.97, 1.6, 1.07); line(lit, x - .8, y - .45, x, y, -2.2, .04, '#2a1a17'); line(lit, x + .8, y - .45, x, y, -2.2, .04, '#2a1a17'); } }
};
// ---------- 2 크롬 서버실: 끝없이 늘어선 랙, 0만 뜨는 화면, 세로 형광등
const server = o => {
  const { R, X0, X1, Y1, Y0, r, lit, met, glo, dec, dq } = o;
  for (const [a, b, y] of o.floors) for (let x = a + .3; x < b - 2; x += 2.35) { if (!o.clear(x, y, 2)) continue; let h = 0; while (h < 11 && !o.S(Math.floor(x + 1), y + h) && !o.S(Math.floor(x), y + h) && y + h < Y1 - 1) h++; h = Math.min(h - .6, 9.4); if (h < 3) continue; met.box(x + 1, y + h / 2, -3.7, 2.1, h, 1.4, '#8fb4bd', .06); for (let k = 0; k * 2 + 2.2 < h; k++) dq(dec, 'rack', x + .1, y + .2 + k * 2, -2.98, 1.8, 1.9); glo.box(x + 2.13, y + h / 2, -3.05, .07, h - .3, .07, '#35e6ff', 0); if (R() < .35) { lit.box(x + 1, y + 2.6, -2.9, 1.9, .8, .12, '#04141a', .04); dq(dec, 'zero', x + .12, y + 2.3, -2.82, 1.76, .6); } }
  for (let x = X0 + 3; x < X1 - 3; x += 5.5) { const y = Y1 - 3.15; if (!o.S(Math.floor(x), Math.floor(y))) { met.box(x + 1.4, y, -1.6, 3.2, .16, .6, '#cfe6ea', .04); glo.box(x + 1.4, y - .1, -1.6, 2.9, .06, .3, '#dffbff', 0); } }
  for (let i = 0; i < r.W / 5; i++) { const x = X0 + 2 + R() * (r.W - 7); sag(lit, x, Y1 - 3.1, 3 + R() * 2, .8 + R(), -2.5, ['#0b5a6a', '#0f2a35', '#35c9dd'][i % 3], .06); }
  void Y0;
};
// ---------- 3 릴 샤프트: 벽 전체가 돌아가는 거대한 릴, 수직으로 흐르는 테이프
const shaft = o => {
  const { R, G, X0, Y0, r, lit, met, glo, anim } = o; const put = (x, y, R0, s) => { const m = deckReel(R0, '#efe0c0', '#6b3018'); m.position.set(x, y, -3.7); m.scale.z = 4; G.add(m); anim.push([m, s]); lit.ring(x, y, -4, R0 * 1.06, .22, 'z', '#f0c63a', 40, 6); };
  for (let i = 0; i * 9.6 + 5 < r.H - 2; i++) { const y = Y0 + 5.6 + i * 9.6; put(X0 + 9.2, y, 4.3, .22); put(X0 + 20.8, y + 4, 4.3, -.22); for (const [x, dx] of [[4.75, 0], [25.25, 0]]) lit.box(X0 + x + dx, y + 2, -3.5, .12, 9.6, .7, '#7a3a1c', .01); line(lit, X0 + 11, y + 4.1, X0 + 18.6, y + 7.7, -3.55, .3, '#7a3a1c'); line(lit, X0 + 18.6, y + .1, X0 + 11.6, y - 3.4, -3.58, .3, '#8c4522'); }
  for (let y = Y0 + 3; y < Y0 + r.H - 3; y += 3) for (const x of [1.6, 28.4]) { met.cyl(X0 + x, y, -3.2, .35, .5, 'z', '#d8cdb8', 14); glo.box(X0 + x, y + 1.5, -4.2, .4, .1, .05, '#ffe169', 0); } void R;
};
// ---------- 4 메탈 코어: 쇳물, 전자석 기둥, 사슬
const core = o => {
  const { R, G, W, T, X0, X1, Y0, Y1, r, lit, met, glo, anim, runs } = o;
  for (let y = Y0; y < Y1; y++) runs(X0, X1, x => W.at(x, y) === T.SPIKE_U, (a, b) => { glo.box((a + b) / 2, y + .1, -1.4, b - a, .22, 6, '#ff4a0c', 0); for (let i = 0; i < (b - a) * 1.5; i++) glo.box(a + .3 + R() * (b - a - .6), y + .22, -3.8 + R() * 4, .3 + R() * .8, .05, .2 + R() * .3, '#ffc04a', 0); });
  fill(o, 3.6, (x, y) => { let h = 0; while (h < 12 && !o.S(Math.floor(x + 1.6), y + h) && y + h < Y1) h++; h -= .4; if (h < 4) return 1; met.cyl(x + 1.6, y + h / 2, -3.3, .5, h, 'y', '#3a3032', 14); for (let k = .7; k < h - .5; k += .62) { const hot = (k / h) < .45; (hot ? glo : met).ring(x + 1.6, y + k, -3.3, .82, .2, 'y', hot ? ['#ff5a1c', '#ff7a2c', '#c9320c'][R() * 3 | 0] : '#8a4a30', 18, 6); } met.box(x + 1.6, y + .3, -3.3, 2.6, .6, 1.8, '#2b2326', .06); return 3.6 + R() * 2.4; });
  for (let i = 0; i < r.W / 5; i++) { const x = X0 + 2 + R() * (r.W - 4), l = 2 + R() * 5; let y = Y1 - 3; if (o.S(Math.floor(x), Math.floor(y - 1))) continue; for (let k = 0; k < l / .42; k++) { y -= .42; if (o.S(Math.floor(x), Math.floor(y))) break; met.ring(x, y, -2.4, .16, .05, k % 2 ? 'x' : 'z', '#6d5f5c', 8, 5); } met.box(x, y - .35, -2.4, .5, .4, .4, '#4b4346', .05); }
  for (let i = 0; i < 5; i++) { const y = Y0 + r.H * .38 + i * .5; lit.box(X0 + r.W / 2, y, -4.45, r.W - 2, .14, .2, i % 2 ? '#3a2422' : '#251c1f', .02); } void G; void anim;
};
// ---------- 5 안테나 외벽: 벽 없는 우주. 등 뒤로 방송국 자체, 거대한 카세트가 보인다
let faceT; const faceTex = () => faceT ??= tex(canvas(1024, 256, g => { g.fillStyle = '#fff4da'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#e2622b'; g.fillRect(0, 0, 1024, 58); g.fillStyle = '#e7ab3c'; g.fillRect(0, 58, 1024, 26); g.fillStyle = '#1f9f97'; g.fillRect(0, 84, 1024, 16); g.fillStyle = '#2a1a17'; g.font = '104px Michroma, sans-serif'; g.textBaseline = 'middle'; g.fillText('A', 44, 180); g.textAlign = 'right'; g.fillText('C-90', 980, 180); }));
const mast = (o, x, y, h) => { const { met, glo, lit } = o; met.cyl(x, y + h / 2, -2.6, .09, h, 'y', '#8b86a0', 8); for (let k = 1; k < h; k += 1.1) met.box(x, y + k, -2.6, .9 - k / h * .6, .07, .07, '#cfccc6', .01); glo.ball(x, y + h + .1, -2.6, .16, .16, .16, '#ff4a36', 8); for (const s of [-1, 1]) line(lit, x, y + h * .85, x + s * h * .4, y, -2.7, .02, '#8b86a0'); };
const dishAt = (o, x, y, s, a) => { const g = new THREE.Group(), b = new Builder(), N = 28; for (let i = 0; i < N; i++) for (let k = 0; k < 5; k++) { const P = (u, v) => [Math.cos(u / N * TAU) * v / 5, (v / 5) ** 2 * .42, Math.sin(u / N * TAU) * v / 5], c = k === 4 ? '#e2622b' : (i % 4 === 0 ? '#b7b3c4' : '#efece6'); b.quad(P(i, k), P(i, k + 1), P(i + 1, k + 1), P(i + 1, k), c); b.quad(P(i + 1, k), P(i + 1, k + 1), P(i, k + 1), P(i, k), '#8b86a0'); } for (let i = 0; i < 3; i++) { const t = i / 3 * TAU + .5; b.cyl(Math.cos(t) * .2, .42, Math.sin(t) * .2, .015, .6, 'y', '#cfccc6', 5); } b.ball(0, .74, 0, .09, .09, .09, '#e2622b', 8); g.add(mesh(b)); g.scale.setScalar(s); g.position.set(x, y, -3.4 - s * .3); g.rotation.set(.55, 0, a); o.G.add(g); o.met.cyl(x, y - s * .28, -3.4 - s * .3, .16 * Math.sqrt(s), s * .9, 'y', '#8b86a0', 10); return g; };
const hull = o => {
  const { G, R, X0, X1, Y0, Y1, r, anim, met, glo } = o;
  if (r.id === 'hull') { // 방송국의 옆면: 카세트 껍데기, 라벨, 두 개의 릴 창
    const b = new Builder(), cx = X0 + r.W / 2, z = -15, H = 15, y = Y0 + 1.2; b.box(cx, y, z, r.W + 8, H, 1.6, '#6d6280', .5).box(cx, y - .4, z + .9, 34, 7.4, .3, '#17121f', 1.2); for (const [sx, sy] of [[-1, 1], [1, 1]]) b.cyl(cx + sx * (r.W / 2 + 2), y + sy * 6, z + .9, .8, .3, 'z', '#8d8073', 14); G.add(mesh(b));
    for (const s of [-1, 1]) { const m = deckReel(5.6, '#8f86a6', '#3a2030'); m.position.set(cx + s * 10, y - .4, z + 1.6); m.scale.z = 2.4; G.add(m); anim.push([m, .14]); }
    const f = new THREE.Mesh(new THREE.PlaneGeometry(r.W - 6, 3), new THREE.MeshStandardMaterial({ map: faceTex(), roughness: .8, color: '#7d7296' })); f.position.set(cx, y + 5.3, z + .86); G.add(f);
  }
  if (r.id === 'dish') { const g = dishAt(o, X0 + 15, Y0 + 14, 11, .16); g.position.z = -12; for (let i = 0; i < 4; i++) met.cyl(X0 + 15 + (i % 2 ? 1 : -1) * 2, Y0 + 6, -11 - (i >> 1) * 3, .3, 15, 'y', '#8b86a0', 8); }
  fill(o, 3, (x, y) => { const k = R(); if (k < .5) { dishAt(o, x + 1.3, y + 1.7 + R(), 1.5, (R() - .5) * .8); return 3; } if (k < .85) { mast(o, x + .8, y, 4 + R() * 4); return 2; } for (let i = 0; i < 3; i++) { met.box(x + .8 + i * 1.5, y + 1.6, -3, 1.35, 2.2, .1, '#2b2f7a', .02); glo.box(x + .8 + i * 1.5, y + 1.6, -2.93, 1.2, .03, .02, '#8f9cff', 0); glo.box(x + .8 + i * 1.5, y + 2.2, -2.93, 1.2, .03, .02, '#5a66d8', 0); } met.cyl(x + 2.3, y + .3, -3, .08, .8, 'y', '#8b86a0', 6); return 5; });
  void X1; void Y1; void MAT;
};
export const DRESS = {
  1: { band: true, decals: ['cargo', 'label', 'stripes', 'warn', 'arrow', 'type1', 'cargo', 'lamp'], build: dock },
  2: { chrome: true, glowLip: true, decals: ['rack', 'zero', 'ports', 'type2', 'wave', 'bars'], build: server },
  3: { decals: ['reel', 'type3', 'tapes', 'reel', 'arrow'], build: shaft },
  4: { glowLip: true, decals: ['stripes', 'type4', 'knobs', 'bigvu', 'vu'], build: core },
  5: { open: true, decals: ['type5', 'lamp', 'buttons', 'slot'], build: hull },
};
