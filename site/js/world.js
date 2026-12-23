// 방의 고정 지형과 배경을 하나의 메시 묶음으로 굽는다
import * as THREE from 'three';
import { T, CW, CH } from './level.js';
import { Builder, MAT, PAL, mesh, rng, panelTex, decalTex, tex, canvas } from './kit.js';
import { deckReel } from './actors.js';
const FZ = 1.5, WALL = -4.6, solid = t => t === T.SOLID || t === T.CONV_L || t === T.CONV_R;
export let decal, mats;
export function initWorldMats() {
  decal = decalTex(); const pt = panelTex(); mats = {
    panel: new THREE.MeshStandardMaterial({ map: pt, vertexColors: true, roughness: .72, metalness: .03 }),
    decal: new THREE.MeshStandardMaterial({ map: decal.map, emissiveMap: decal.emissiveMap, emissive: '#ffffff', emissiveIntensity: 1.5, roughness: .5 }),
    noise: (() => { const c = canvas(64, 128, (g, w, h) => { const r = rng(5); for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) { const v = r(); g.fillStyle = `rgba(${200 + v * 55 | 0},${225 + v * 30 | 0},255,${v > .45 ? .25 + v * .6 : .08})`; g.fillRect(x, y, 2, 2); } }), t = tex(c, { near: 1, rep: 1 }); return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: '#8fb4d8', opacity: .8, blending: THREE.AdditiveBlending }); })(),
    conv: (() => { const c = canvas(128, 32, (g) => { g.fillStyle = '#2b2422'; g.fillRect(0, 0, 128, 32); g.fillStyle = '#e7ab3c'; for (const x of [10, 74]) { g.beginPath(); g.moveTo(x, 4); g.lineTo(x + 18, 4); g.lineTo(x + 34, 16); g.lineTo(x + 18, 28); g.lineTo(x, 28); g.lineTo(x + 16, 16); g.fill(); } }), mk = () => new THREE.MeshStandardMaterial({ map: tex(c, { rep: 1 }), roughness: .8 }); return { 1: mk(), '-1': mk() }; })(),
  };
}
const dq = (b, n, x, y, z, w, h) => { const [u0, v0, u1, v1] = decal.uv(n); b.quad([x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], '#ffffff', [u0, v0, u1, v1]); };
export function buildRoom(W, r, scr) {
  const G = new THREE.Group(), P = PAL[r.zone], R = rng(r.x * 31 + r.y * 7 + 5), pan = new Builder(), lit = new Builder(), glo = new Builder(), dec = new Builder(), met = new Builder(), scrB = [0, 1, 2, 3].map(() => new Builder());
  const X0 = r.x, Y0 = r.y, X1 = X0 + r.W, Y1 = Y0 + r.H, S = (x, y) => solid(W.at(x, y)), anim = [];
  // 바깥 테두리에 이어진 덩어리만 벽까지 깊게 뻗는다
  const mass = new Set(), q = []; const key = (x, y) => y * W.W + x; for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) if ((x === X0 || x === X1 - 1 || y === Y0 || y === Y1 - 1) && S(x, y)) { mass.add(key(x, y)); q.push([x, y]); }
  while (q.length) { const [x, y] = q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const i = x + a, j = y + b; if (i >= X0 && i < X1 && j >= Y0 && j < Y1 && S(i, j) && !mass.has(key(i, j))) { mass.add(key(i, j)); q.push([i, j]); } } }
  const back = (x, y) => mass.has(key(x, y)) ? WALL : -1.4;
  const dist = (x, y) => { for (let d = 1; d < 4; d++) for (let j = -d; j <= d; j++) for (let i = -d; i <= d; i++) if (Math.max(Math.abs(i), Math.abs(j)) === d && !S(x + i, y + j) && x + i > 0 && y + j > 0) return d; return 4; };
  const col = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString();
  const cell = () => { const i = R() * 64 | 0, u = (i % 8) / 8, v = 1 - (i >> 3) / 8, e = .003; return [u + e, v - 1 / 8 + e, u + 1 / 8 - e, v - e]; };
  const used = new Set();
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
    const t = W.at(x, y);
    if (solid(t)) {
      const d = dist(x, y), k = [0, 0, .42, .72, .86][d], z0 = back(x, y), c = col(R() < .25 ? P.wall2 : P.wall, P.deep, k);
      pan.quad([x, y, FZ], [x + 1, y, FZ], [x + 1, y + 1, FZ], [x, y + 1, FZ], c, cell());
      const c2 = col(P.wall2, P.deep, .25);
      if (!S(x, y + 1)) pan.quad([x, y + 1, FZ], [x + 1, y + 1, FZ], [x + 1, y + 1, z0], [x, y + 1, z0], P.wall, cell());
      if (!S(x, y - 1)) pan.quad([x, y, z0], [x + 1, y, z0], [x + 1, y, FZ], [x, y, FZ], c2, cell());
      if (!S(x + 1, y)) pan.quad([x + 1, y, FZ], [x + 1, y, z0], [x + 1, y + 1, z0], [x + 1, y + 1, FZ], c2, cell());
      if (!S(x - 1, y)) pan.quad([x, y, z0], [x, y, FZ], [x, y + 1, FZ], [x, y + 1, z0], c2, cell());
    } else if (t === T.SPIKE_U || t === T.SPIKE_D) {
      const u = t === T.SPIKE_U; for (let i = 0; i < 3; i++) for (const z of [-.7, .15, .95]) { const xx = x + .18 + i * .32, h = .5 + R() * .16; met.cyl(xx, u ? y + h / 2 : y + 1 - h / 2, z, u ? .12 : 0, h, 'y', '#c9c2b8', 6, u ? 0 : .12); lit.cyl(xx, u ? y + .05 : y + .95, z, .15, .1, 'y', P.lip, 6); }
    }
    if (t === T.ONEWAY) { met.box(x + .5, y + .88, 0, .98, .2, 2.3, '#8d8073', .04); for (let i = 0; i < 4; i++) lit.box(x + .14 + i * .24, y + .97, 0, .1, .06, 2.1, P.lip2, .01); glo.box(x + .5, y + .87, 1.16, .5, .06, .03, P.acc, 0); }
  }
  // 모서리 립: 윗면/아랫면/옆면
  const runs = (x0, x1, f, fn) => { let s = null; for (let i = x0; i <= x1; i++) { const v = i < x1 && f(i); if (v && s === null) s = i; if (!v && s !== null) { fn(s, i); s = null; } } };
  for (let y = Y0; y < Y1; y++) {
    runs(X0, X1, x => S(x, y) && !S(x, y + 1), (a, b) => { lit.box((a + b) / 2, y + .87, FZ + .03, b - a + .06, .26, .22, P.lip, .05); lit.box((a + b) / 2, y + .69, FZ + .02, b - a, .1, .14, P.acc2, .02); lit.box((a + b) / 2, y + .6, FZ + .015, b - a, .06, .1, P.lip2, .02); });
    runs(X0, X1, x => S(x, y) && !S(x, y - 1), (a, b) => { lit.box((a + b) / 2, y + .1, FZ + .02, b - a + .04, .22, .18, P.lip2, .05); for (let x = a + 1; x < b - .5; x += 3) if (R() < .8) glo.box(x + .5, y - .01, FZ - .5, .9, .05, .12, P.key, 0); });
  }
  for (let x = X0; x < X1; x++) for (const s of [1, -1]) runs(Y0, Y1, y => S(x, y) && !S(x + s, y), (a, b) => lit.box(x + (s > 0 ? .95 : .05), (a + b) / 2, FZ + .02, .16, b - a, .16, P.lip2, .04));
  // 컨베이어, 노이즈
  for (let y = Y0; y < Y1; y++) for (const [tt, d] of [[T.CONV_R, 1], [T.CONV_L, -1]]) runs(X0, X1, x => W.at(x, y) === tt, (a, b) => { const g = new Builder(); g.quad([a, y + 1.03, 1.35], [b, y + 1.03, 1.35], [b, y + 1.03, -1.35], [a, y + 1.03, -1.35], '#ffffff', d > 0 ? [0, 0, (b - a) / 3, 1] : [(b - a) / 3, 0, 0, 1]); const m = mesh(g, mats.conv[d]); m.castShadow = false; G.add(m); for (const x of [a + .1, b - .1]) met.cyl(x, y + .85, 0, .2, 3.1, 'z', '#8d8073', 12); });
  const nb = new Builder(); for (let x = X0; x < X1; x++) runs(Y0, Y1, y => W.at(x, y) === T.NOISE, (a, b) => { for (const z of [-1, 1]) nb.quad([x + .02, a, z], [x + .98, a, z], [x + .98, b, z], [x + .02, b, z], '#fff', [R(), R(), R() + .5, R() + (b - a) / 6]); for (const y of [a + .06, b - .06]) { lit.box(x + .5, y, 0, 1.04, .16, 3.2, P.lip2, .04); glo.box(x + .5, y, 1.62, .7, .08, .04, '#bfe6ff', 0); } });
  if (!nb.empty) { const m = mesh(nb, mats.noise, false); m.renderOrder = 5; G.add(m); }
  // 앞면 장식: 넓은 덩어리에만
  const place = (n, w, h) => { for (let tr = 0; tr < 14; tr++) { const x = X0 + (R() * (r.W - w) | 0), y = Y0 + (R() * (r.H - h) | 0); let ok = true; for (let j = 0; j < h && ok; j++) for (let i = 0; i < w && ok; i++) if (!S(x + i, y + j) || used.has(key(x + i, y + j)) || !S(x + i, y + j + 1)) ok = false; if (!ok) continue; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add(key(x + i, y + j)); dq(dec, n, x + .06, y + .06, FZ + .03, w - .12, h - .12); lit.box(x + w / 2, y + h / 2, FZ, w - .02, h - .02, .04, P.lip2, .01); return; } };
  const D = ['slot', 'buttons', 'vu', 'knobs', 'label', 'keys', 'ports', 'reel', 'bars', 'type' + r.zone, 'lamp', 'warn', 'arrow', 'tapes', 'wave']; const DS = { slot: [3, 2], keys: [3, 1], ports: [2, 2], reel: [2, 2], bars: [2, 2], tapes: [3, 2], wave: [2, 2], lamp: [1, 1], warn: [1, 1], ['type' + r.zone]: [3, 1] };
  for (let i = 0; i < r.W * r.H / 26; i++) { const n = D[R() * D.length | 0]; place(n, ...(DS[n] || [2, 1])); }
  // ---- 뒷벽
  const win = (x, y) => (r.windows || []).some(([a, b, w, h]) => x >= X0 + a && x < X0 + a + w && y >= Y0 + b && y < Y0 + b + h);
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { if (win(x, y) || mass.has(key(x, y)) && dist(x, y) > 1) continue; const h = (y - Y0) / r.H; pan.quad([x, y, WALL], [x + 1, y, WALL], [x + 1, y + 1, WALL], [x, y + 1, WALL], col(P.bg, P.bg2, (R() * .5 + .5 * (1 - h))), cell()); }
  for (const [a, b, w, h] of r.windows || []) { const x = X0 + a, y = Y0 + b; for (const [cx, cy, ww, hh] of [[x + w / 2, y, w + .6, .5], [x + w / 2, y + h, w + .6, .5], [x, y + h / 2, .5, h], [x + w, y + h / 2, .5, h]]) lit.box(cx, cy, WALL + .15, ww, hh, .7, P.lip2, .1); for (let i = 3; i < w; i += 3) lit.box(x + i, y + h / 2, WALL, .22, h, .3, P.lip2, .05); glo.box(x + w / 2, y + .3, WALL + .35, w * .8, .05, .05, P.acc, 0); }
  // 벽을 가로지르는 세 줄 띠: 카세트 라벨 색
  for (const [dy, c, h] of [[0, P.lip, .5], [-.55, P.acc2, .26], [-.88, '#e8dcc0', .14]]) for (let x = X0 + 1; x < X1 - 1; x++) { const y = Y0 + r.H * .42 + dy; if (!win(x, y | 0) && !mass.has(key(x, y | 0))) pan.quad([x, y, WALL + .02], [x + 1, y, WALL + .02], [x + 1, y + h, WALL + .02], [x, y + h, WALL + .02], col(c, P.bg2, .25), cell()); }
  // 배관과 케이블
  for (let i = 0; i < r.h * 3; i++) { const y = Y0 + 11 + (i % 3) * .5 + (i / 3 | 0) * 14; met.cyl(X0 + r.W / 2, Math.min(y, Y1 - 3.5), WALL + .5 + i % 3 * .1, .13 + R() * .08, r.W - 2, 'x', [P.lip2, '#8d8073', P.lip][i % 3], 10); }
  for (let i = 0; i < r.W / 6; i++) { const x = X0 + 2 + R() * (r.W - 6), y = Y1 - 3.2, w = 2 + R() * 3, dr = 1 + R() * 2.4, z = -3.4 + R() * 1.4, c = ['#1b1210', P.lip, '#3a2b27'][R() * 3 | 0]; let px = x, py = y; for (let k = 1; k <= 12; k++) { const u = k / 12, nx = x + w * u, ny = y - Math.sin(u * Math.PI) * dr, L = Math.hypot(nx - px, ny - py); const a = Math.atan2(ny - py, nx - px), t = .05, ox = -Math.sin(a) * t, oy = Math.cos(a) * t; lit.quad([px - ox, py - oy, z], [nx - ox, ny - oy, z], [nx + ox, ny + oy, z], [px + ox, py + oy, z], c); px = nx; py = ny; } }
  // 바닥 소품: 릴 데크 캐비닛, 모니터 탑, 테이프 선반
  const floors = []; for (let y = Y0 + 1; y < Y1 - 5; y++) runs(X0, X1, x => S(x, y) && mass.has(key(x, y)) && !S(x, y + 1) && !S(x, y + 2) && !S(x, y + 3) && !S(x, y + 4), (a, b) => { if (b - a > 3) floors.push([a, b, y + 1]); });
  const dks = r.ents.filter(e => e.type === 'deck' || e.type === 'sign' || e.type === 'ability');
  for (const [a, b, y] of floors) for (let x = a + .6 + R(); x < b - 3;) {
    if (dks.some(dk => dk.type === 'deck' ? Math.abs(dk.y - y) < 1 && x + 3 > dk.x - 1.2 && x < dk.x + 3.4 : dk.type === 'ability' && x + 2.4 > dk.x - .8 && x < dk.x + 1.8)) { x += 1; continue; }
    const k = R(), z = -3.1 - R() * .4; let w = 2.4;
    if (k < .34) { // 릴 투 릴
      const h = 4.2 + R(); lit.box(x + 1.2, y + h / 2, z, 2.3, h, 1.5, col(P.wall, P.bg, .3), .1); lit.box(x + 1.2, y + h - 1.15, z + .77, 2.1, 1.9, .06, P.lip2, .05); for (const s of [0, 1]) { const m = deckReel(.46); m.position.set(x + .68 + s * 1.04, y + h - .95, z + .86); G.add(m); anim.push([m, s ? 1.1 : 1.6]); } dq(dec, 'buttons', x + .2, y + h - 2.6, z + .79, 1, .5); dq(dec, 'vu', x + 1.2, y + h - 2.6, z + .79, 1, .5); dq(dec, 'slot', x + .3, y + .5, z + .79, 1.8, 1.05);
    } else if (k < .64) { // 모니터 탑
      let yy = y; const n = 2 + (R() * 2 | 0); w = 2; for (let i = 0; i < n; i++) { const s = 1.5 + R() * .3, ox = (R() - .5) * .3; lit.box(x + 1 + ox, yy + s * .4, z, s, s * .8, 1.4, col(P.wall, P.wall2, R()), .12); lit.box(x + 1 + ox, yy + s * .43, z + .71, s * .84, s * .62, .06, '#17100f', .08); const sb = scrB[R() * 4 | 0]; sb.quad([x + 1 + ox - s * .36, yy + s * .17, z + .75], [x + 1 + ox + s * .36, yy + s * .17, z + .75], [x + 1 + ox + s * .36, yy + s * .69, z + .75], [x + 1 + ox - s * .36, yy + s * .69, z + .75], '#fff', [0, 0, 1, 1]); yy += s * .8; }
    } else if (k < .84) { w = 3; lit.box(x + 1.5, y + 1.6, z, 2.9, 3.2, 1.1, P.lip2, .06); for (let i = 0; i < 2; i++) dq(dec, 'tapes', x + .15, y + .2 + i * 1.5, z + .57, 2.7, 1.35); }
    else { w = 1.6; lit.box(x + .8, y + .55, z + .3, 1.4, 1.1, 1.2, col(P.lip, P.bg, .3), .08); dq(dec, 'label', x + .2, y + .3, z + .92, 1.2, .6); }
    x += w + .5 + R() * 3.2;
  }
  for (const [b, m, s] of [[pan, mats.panel, 1], [lit, MAT.lit, 1], [met, MAT.metal, 1], [glo, MAT.glow, 0], [dec, mats.decal, 1]]) if (!b.empty) { const o = mesh(b, m, !!s); if (m === mats.decal) o.castShadow = false; G.add(o); }
  scrB.forEach((b, i) => { if (!b.empty) { const o = mesh(b, scr.S[i].m, false); G.add(o); } });
  G.userData = { anim, room: r }; return G;
}
// 창밖의 우주
export function buildSpace() {
  const G = new THREE.Group(), r = rng(44), n = 900, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (r() - .5) * 150; p[i * 3 + 1] = (r() - .5) * 90; p[i * 3 + 2] = -r() * 12; }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffe9c9', size: .22, fog: false })));
  const pt = tex(canvas(512, 512, (g) => { const c = ['#e2622b', '#e7ab3c', '#efe0c0', '#c9502a', '#8c3a2b', '#e7ab3c', '#2a9d95', '#efe0c0', '#e2622b']; for (let y = 0; y < 512; y += 2) { g.fillStyle = c[Math.floor(y / 512 * 9 + Math.sin(y * .09) * .35 + .4) % 9]; g.fillRect(0, y, 512, 2); } g.fillStyle = 'rgba(40,16,10,.14)'; for (let i = 0; i < 300; i++) g.fillRect(r() * 512, r() * 512, 40 + r() * 160, 2); }));
  const pl = new THREE.Mesh(new THREE.SphereGeometry(11, 48, 32), new THREE.MeshLambertMaterial({ map: pt, fog: false })); pl.position.set(9, 3, -16); pl.rotation.z = .35; G.add(pl);
  const rg = new THREE.Mesh(new THREE.RingGeometry(14, 20, 80, 1), new THREE.MeshBasicMaterial({ color: '#e7ab3c', transparent: true, opacity: .38, side: THREE.DoubleSide, fog: false })); rg.position.copy(pl.position); rg.rotation.set(1.25, .3, .1); G.add(rg); G.userData.planet = pl; return G;
}
