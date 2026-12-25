// 효과음과 음악을 전부 WebAudio로 합성한다. 음원 파일은 없다.
import { songOf } from '../songs/index.ts';
import type { EventName, GameEvents } from '../engine/events.ts';
import type { SongId } from '../engine/types.ts';
import { createMusic } from './music.ts';

let ctx,
  master,
  sfx,
  mus,
  lp,
  echo,
  noiseBuf,
  musicOn = true,
  muted = false;
const mf = m => 440 * 2 ** ((m - 69) / 12);
export function initAudio() {
  if (ctx) {
    ctx.resume?.();
    return;
  }
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.8;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.ratio.value = 5;
  master.connect(comp).connect(ctx.destination);
  sfx = ctx.createGain();
  sfx.gain.value = 0.85;
  sfx.connect(master);
  mus = ctx.createGain();
  mus.gain.value = 0.42;
  lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 9000;
  mus.connect(lp).connect(master);
  echo = ctx.createDelay(1);
  echo.delayTime.value = 0.27;
  const fb = ctx.createGain();
  fb.gain.value = 0.34;
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 2300;
  const w = ctx.createGain();
  w.gain.value = 0.3;
  echo.connect(f).connect(fb).connect(echo);
  f.connect(w).connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const h = ctx.createBufferSource();
  h.buffer = noiseBuf;
  h.loop = true;
  const hf = ctx.createBiquadFilter();
  hf.type = 'highpass';
  hf.frequency.value = 4500;
  const hg = ctx.createGain();
  hg.gain.value = 0.006;
  h.connect(hf).connect(hg).connect(mus);
  h.start(); // 테이프 히스
  startMusic();
}
export const setMuted = m => {
  muted = m;
  if (master) master.gain.setTargetAtTime(m ? 0 : 0.8, ctx.currentTime, 0.02);
};
/** 음악 크기를 정하는 유일한 자리. 끄거나 멈췄으면 0 */
let hot = false,
  held = false;
const musicGain = () => mus?.gain.setTargetAtTime(!musicOn || held ? 0 : hot ? 0.62 : 0.42, ctx.currentTime, 0.05);
/** 일시정지 동안 음악만 멈춘다. 메뉴 소리는 그대로 나고, 풀면 멈춘 마디에서 이어진다. */
export const holdMusic = (v: boolean) => {
  if (held === v) return;
  held = v;
  musicGain();
};
export const setMusic = v => {
  musicOn = v;
  musicGain();
};
export const pauseAudio = p => {
  if (ctx) p ? ctx.suspend() : ctx.resume();
};
function tone(o) {
  // {f, f2, t, type, g, a, at, det, out, wet}
  const t0 = ctx.currentTime + (o.at || 0),
    n = ctx.createOscillator(),
    g = ctx.createGain();
  n.type = o.type || 'square';
  n.frequency.setValueAtTime(o.f, t0);
  if (o.f2) n.frequency.exponentialRampToValueAtTime(Math.max(12, o.f2), t0 + o.t);
  if (o.det) n.detune.value = o.det;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(o.g ?? 0.2, t0 + (o.a ?? 0.004));
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + o.t);
  let l = n;
  if (o.lp) {
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(o.lp, t0);
    if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t0 + o.t);
    f.Q.value = o.q ?? 1;
    n.connect(f);
    l = f;
  }
  l.connect(g).connect(o.out || sfx);
  if (o.wet) g.connect(echo);
  n.start(t0);
  n.stop(t0 + o.t + 0.03);
}
function noise(o) {
  const t0 = ctx.currentTime + (o.at || 0),
    n = ctx.createBufferSource(),
    g = ctx.createGain(),
    f = ctx.createBiquadFilter();
  n.buffer = noiseBuf;
  n.loop = true;
  f.type = o.ft || 'bandpass';
  f.frequency.setValueAtTime(o.f, t0);
  if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.t);
  f.Q.value = o.q ?? 1;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(o.g ?? 0.3, t0 + (o.a ?? 0.003));
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + o.t);
  n.connect(f)
    .connect(g)
    .connect(o.out || sfx);
  if (o.wet) g.connect(echo);
  n.start(t0, Math.random() * 1.5);
  n.stop(t0 + o.t + 0.03);
}
const clunk = (at = 0, g = 0.3) => {
  noise({ f: 1900, t: 0.035, g, at });
  tone({ f: 190, f2: 80, t: 0.07, type: 'triangle', g: g * 1.2, at });
  noise({ f: 4200, t: 0.02, g: g * 0.6, at: at + 0.045 });
};
let reelN = 0,
  reelT = 0,
  stepAlt = 0,
  rewNodes = null;
/** 규칙과 상관없이 화면이 내는 소리 */
type UiSound = 'step' | 'tick' | 'ui' | 'type';
/** 모든 사건은 소리를 정해야 한다. 조용한 것이 맞으면 빈 함수로 적는다 */
const SFX: { [K in EventName]: (d?: GameEvents[K]) => void } & Record<UiSound, () => void> = {
  step() {
    stepAlt ^= 1;
    noise({ f: stepAlt ? 900 : 1200, t: 0.04, g: 0.07, q: 2 });
    tone({ f: stepAlt ? 120 : 140, f2: 70, t: 0.04, type: 'triangle', g: 0.09 });
  },
  jump() {
    tone({ f: 260, f2: 620, t: 0.13, g: 0.1, type: 'square', lp: 2600 });
    noise({ f: 1500, t: 0.05, g: 0.08 });
  },
  djump() {
    tone({ f: 420, f2: 1100, t: 0.15, g: 0.1, type: 'square', lp: 3800, wet: 1 });
    tone({ f: 640, f2: 1500, t: 0.15, g: 0.06, type: 'sawtooth', at: 0.035, wet: 1 });
    noise({ f: 3000, f2: 7000, t: 0.12, g: 0.1 });
  },
  kick() {
    noise({ f: 500, t: 0.08, g: 0.3 });
    tone({ f: 170, f2: 90, t: 0.14, type: 'triangle', g: 0.26 });
    tone({ f: 990, t: 0.05, type: 'square', g: 0.07, at: 0.03 });
  },
  breaker() {
    clunk(0, 0.6);
    tone({ f: 60, t: 0.9, type: 'sawtooth', g: 0.16, lp: 420, at: 0.08, a: 0.2 });
    for (let i = 0; i < 7; i++) noise({ f: 700, t: 0.05, g: 0.22, at: 0.5 + i * 0.09, q: 2 });
    [55, 62, 67].forEach((m, i) => tone({ f: mf(m + 12), t: 0.5, type: 'triangle', g: 0.12, at: 1.15 + i * 0.09, wet: 1 }));
  },
  flop() {
    noise({ f: 900, f2: 300, t: 0.1, g: 0.3 });
    for (let i = 0; i < 4; i++) noise({ f: 2600, t: 0.03, g: 0.1, at: 0.08 + i * 0.09, q: 3 });
  },
  tock() {
    // 메트로놈: 이 소리가 나는 동안에만 움직여도 된다
    tone({ f: 1250, f2: 900, t: 0.06, type: 'triangle', g: 0.42 });
    noise({ f: 2400, t: 0.02, g: 0.3, q: 4 });
  },
  rubble() {
    noise({ f: 420, f2: 90, t: 0.7, g: 0.6, ft: 'lowpass' });
    for (let i = 0; i < 9; i++) noise({ f: 700 + Math.random() * 1500, t: 0.05, g: 0.22, at: 0.05 + i * 0.06, q: 3 });
    [60, 67, 72].forEach((m, i) => tone({ f: mf(m + 12), t: 0.35, type: 'triangle', g: 0.1, at: 0.5 + i * 0.08, wet: 1 }));
  },
  parcel() {
    noise({ f: 1500, t: 0.12, g: 0.18 });
    [67, 72, 74, 76].forEach((m, i) => tone({ f: mf(m), t: 0.7, type: 'triangle', g: 0.15, at: 0.08 + i * 0.13, wet: 1 }));
  },
  stamp() {
    noise({ f: 260, t: 0.1, g: 0.5, ft: 'lowpass' });
    clunk(0, 0.4);
    [72, 76, 79, 84].forEach((m, i) => tone({ f: mf(m), t: 0.3, type: 'square', lp: 3600, g: 0.09, at: 0.12 + i * 0.06, wet: 1 }));
  },
  upgrade() {
    for (let i = 0; i < 5; i++) noise({ f: 2200 + i * 200, t: 0.025, g: 0.2, at: i * 0.06, q: 5 });
    [64, 71, 76].forEach((m, i) => tone({ f: mf(m), t: 0.5, type: 'triangle', g: 0.14, at: 0.32 + i * 0.09, wet: 1 }));
  },
  travel() {
    clunk(0, 0.4);
    noise({ f: 400, f2: 5200, t: 0.45, g: 0.2, a: 0.1 });
    tone({ f: 180, f2: 1400, t: 0.45, type: 'sawtooth', g: 0.08, lp: 2600, wet: 1 });
  },
  sit() {
    clunk(0, 0.12);
    noise({ f: 5200, ft: 'highpass', t: 0.9, g: 0.03, a: 0.2 });
  },
  heard() {
    [67, 72, 74, 76].forEach((m, i) => tone({ f: mf(m + 12), t: 1.1, type: 'sine', g: 0.08, at: i * 0.22, wet: 1 }));
  },
  miniStart() {
    SFX.lock();
    tone({ f: 73, f2: 294, t: 1.1, type: 'sawtooth', g: 0.2, lp: 1500, wet: 1 });
  },
  shut() {
    clunk(0, 0.3);
    tone({ f: 420, f2: 150, t: 0.14, type: 'square', g: 0.1, lp: 1600 });
  },
  miniDead() {
    for (let i = 0; i < 4; i++) noise({ f: 1100, f2: 80, t: 0.45, g: 0.45, at: i * 0.22, ft: 'lowpass' });
    tone({ f: 620, f2: 30, t: 1.3, type: 'sawtooth', g: 0.15, lp: 2600, lp2: 120 });
    [60, 67, 72, 76, 79, 84].forEach((m, i) => tone({ f: mf(m), t: 0.6, type: 'triangle', g: 0.13, at: 1 + i * 0.08, wet: 1 }));
  },
  rec() {
    tone({ f: 1000, t: 0.08, g: 0.1, type: 'sine' });
    tone({ f: 1000, t: 0.08, g: 0.1, type: 'sine', at: 0.16 });
  },
  note(d) {
    // 스테레오 L/R이 불러 주는 순서. 높이로도 외울 수 있다
    const n = d?.n ?? 0;
    tone({ f: mf(60 + [0, 2, 4, 7, 9, 12][n % 6]), t: 0.3, type: 'triangle', g: 0.2, wet: 1 });
  },
  blast() {
    noise({ f: 1600, f2: 200, t: 0.3, g: 0.4 });
    tone({ f: 240, f2: 50, t: 0.3, type: 'sawtooth', g: 0.18, lp: 1600 });
  },
  cancelOut() {
    tone({ f: 880, f2: 880, t: 0.12, type: 'sine', g: 0.14 });
    tone({ f: 880, f2: 110, t: 0.4, type: 'sine', g: 0.16, at: 0.1 });
  },
  land(d) {
    const g = Math.min(0.26, 0.04 + (d.v || 0) * 0.011);
    noise({ f: 420, t: 0.07, g });
    tone({ f: 130, f2: 55, t: 0.09, type: 'sine', g: g * 1.4 });
  },
  spin() {
    for (let i = 0; i < 5; i++) noise({ f: 900 + i * 420, f2: 2400 + i * 300, t: 0.07, g: 0.15 - i * 0.018, at: i * 0.058, q: 3 });
    tone({ f: 170, f2: 420, t: 0.3, type: 'sawtooth', g: 0.07, lp: 1500 });
  },
  hook() {
    // 테이프가 팽팽하게 물리는 소리
    noise({ f: 3200, f2: 900, t: 0.09, g: 0.26, q: 3 });
    tone({ f: 190, f2: 520, t: 0.16, type: 'sawtooth', g: 0.12, lp: 2200 });
    tone({ f: 1040, t: 0.12, type: 'triangle', g: 0.09, at: 0.05, wet: 1 });
  },
  letgo() {
    noise({ f: 900, f2: 4200, t: 0.16, g: 0.2, q: 1.6 });
    tone({ f: 320, f2: 860, t: 0.16, type: 'square', g: 0.09, lp: 2800, wet: 1 });
  },
  slip(d) {
    tone({ f: d?.wet ? 700 : 1500, f2: d?.wet ? 260 : 900, t: 0.2, type: 'sawtooth', g: 0.07, lp: 2600 });
    noise({ f: d?.wet ? 1400 : 4200, f2: 700, t: 0.18, g: 0.14, q: 4 });
  },
  soak() {
    noise({ f: 1800, f2: 500, t: 0.35, g: 0.24 });
  },
  shake() {
    for (let i = 0; i < 4; i++) noise({ f: 2600 - i * 300, t: 0.05, g: 0.13, at: i * 0.05, q: 2 });
  },
  crank(d) {
    for (let i = 0; i < 6; i++) noise({ f: 2300, t: 0.018, g: 0.2, at: i * 0.035, q: 5 });
    tone({ f: 180 + (d.k ?? 0) * 260, f2: 240 + (d.k ?? 0) * 420, t: 0.24, type: 'triangle', g: 0.2 });
    if (d.k >= 1) tone({ f: 988, t: 0.3, g: 0.12, at: 0.18, wet: 1 });
  },
  winch() {
    for (let i = 0; i < 9; i++) noise({ f: 1500 + i * 90, t: 0.03, g: 0.24, at: i * 0.05, q: 4 });
    tone({ f: 90, f2: 260, t: 0.5, type: 'sawtooth', g: 0.16, lp: 900 });
    tone({ f: 784, t: 0.35, g: 0.12, at: 0.45, wet: 1 });
  },
  ooze() {
    tone({ f: 130, f2: 90, t: 0.35, type: 'sawtooth', g: 0.1, lp: 500 });
  },
  splat() {
    noise({ f: 500, f2: 140, t: 0.2, g: 0.4 });
    tone({ f: 150, f2: 50, t: 0.16, type: 'sine', g: 0.26 });
  },
  puff() {
    noise({ f: 700, f2: 1500, t: 0.4, g: 0.12, a: 0.05 });
    tone({ f: 523, f2: 494, t: 0.4, type: 'sine', g: 0.05, wet: 1 });
  },
  clearAir() {
    noise({ f: 1200, f2: 5200, t: 0.22, g: 0.2 });
  },
  dash() {
    noise({ f: 700, f2: 6000, t: 0.2, g: 0.32, q: 1.4 });
    tone({ f: 300, f2: 2600, t: 0.17, type: 'sawtooth', g: 0.1, lp: 5000, wet: 1 });
  },
  crate(d) {
    const n = Math.min(d?.n ?? 1, 13);
    if (n > 1)
      tone({ f: mf(64 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28][n - 1]), t: 0.16, type: 'triangle', g: 0.13, at: 0.02, wet: 1 });
    noise({ f: 1700, t: 0.09, g: 0.42 });
    noise({ f: 3600, t: 0.16, g: 0.2, at: 0.02 });
    tone({ f: 330, f2: 90, t: 0.1, g: 0.16, type: 'square', lp: 1800 });
    for (let i = 0; i < 3; i++) noise({ f: 2500 + Math.random() * 3000, t: 0.025, g: 0.13, at: 0.05 + Math.random() * 0.13, q: 6 });
  },
  reel() {
    const n = performance.now();
    reelN = n - reelT < 900 ? Math.min(reelN + 1, 14) : 0;
    reelT = n;
    const m = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96, 98, 100, 103, 105][reelN];
    tone({ f: mf(m), t: 0.09, g: 0.075, type: 'square', lp: 5000 });
    tone({ f: mf(m + 7), t: 0.16, g: 0.06, type: 'square', at: 0.045, lp: 5000, wet: 1 });
  },
  stomp() {
    tone({ f: 420, f2: 90, t: 0.14, g: 0.24, type: 'square', lp: 1500 });
    noise({ f: 700, t: 0.08, g: 0.28 });
  },
  kill() {
    noise({ f: 2600, f2: 300, t: 0.22, g: 0.33 });
    tone({ f: 700, f2: 50, t: 0.26, type: 'sawtooth', g: 0.15, lp: 3000 });
  },
  boing() {
    tone({ f: 150, f2: 720, t: 0.24, type: 'sine', g: 0.36 });
    tone({ f: 300, f2: 1300, t: 0.2, type: 'triangle', g: 0.14, wet: 1 });
  },
  clang() {
    for (const f of [523, 1187, 1873, 2711]) tone({ f, t: 0.28, type: 'triangle', g: 0.1, wet: 1 });
    noise({ f: 5000, t: 0.05, g: 0.24 });
  },
  deflect() {
    for (const f of [880, 1320, 1975]) tone({ f, f2: f * 1.5, t: 0.18, type: 'square', g: 0.07, wet: 1, lp: 6000 });
    noise({ f: 4000, t: 0.07, g: 0.22 });
  },
  hurt() {
    tone({ f: 520, f2: 70, t: 0.3, type: 'sawtooth', g: 0.27, lp: 2600 });
    noise({ f: 1000, f2: 200, t: 0.24, g: 0.35 });
  },
  dying() {
    tone({ f: 440, f2: 40, t: 1.1, type: 'sawtooth', g: 0.22, lp: 2200, lp2: 180 });
    tone({ f: 554, f2: 48, t: 1.1, type: 'square', g: 0.1, lp: 1800, lp2: 150 });
  },
  dead() {
    clunk(0, 0.5);
    noise({ f: 5000, f2: 300, t: 0.7, g: 0.2, at: 0.1 });
    tone({ f: 90, f2: 28, t: 0.6, type: 'triangle', g: 0.3, at: 0.05 });
  },
  respawn() {
    clunk(0, 0.35);
    tone({ f: 80, f2: 440, t: 0.35, type: 'sawtooth', g: 0.1, at: 0.06, lp: 1500 });
  },
  safe() {
    clunk(0, 0.2);
  },
  beep(d) {
    tone({ f: 740 + (3 - d.n) * 220, t: 0.11, g: 0.18, type: 'square', lp: 4000 });
  },
  boom() {
    noise({ f: 900, f2: 60, t: 0.8, g: 0.8, ft: 'lowpass' });
    tone({ f: 120, f2: 24, t: 0.6, type: 'sine', g: 0.6 });
    noise({ f: 3000, f2: 800, t: 0.25, g: 0.3 });
  },
  shot() {
    tone({ f: 1300, f2: 240, t: 0.18, type: 'sawtooth', g: 0.08, lp: 3500 });
    noise({ f: 3500, t: 0.14, g: 0.12 });
  },
  pop() {
    noise({ f: 2400, t: 0.05, g: 0.09 });
  },
  screech() {
    tone({ f: 900, f2: 1700, t: 0.2, type: 'sawtooth', g: 0.07, lp: 4200 });
    tone({ f: 933, f2: 1610, t: 0.22, type: 'square', g: 0.04 });
  },
  growl() {
    tone({ f: 70, f2: 130, t: 0.4, type: 'sawtooth', g: 0.22, lp: 700 });
  },
  switch() {
    clunk(0, 0.5);
    tone({ f: 880, t: 0.1, g: 0.12, at: 0.06 });
    tone({ f: 1320, t: 0.16, g: 0.12, at: 0.14, wet: 1 });
  },
  tick() {
    tone({ f: 1500, t: 0.03, g: 0.08 });
  },
  doorClose() {
    noise({ f: 300, t: 0.2, g: 0.5 });
    tone({ f: 90, f2: 40, t: 0.22, type: 'square', g: 0.24, lp: 500 });
  },
  lock() {
    SFX.doorClose();
    tone({ f: 220, t: 0.5, type: 'sawtooth', g: 0.14, lp: 900, at: 0.1 });
    tone({ f: 207, t: 0.5, type: 'sawtooth', g: 0.14, lp: 900, at: 0.1 });
  },
  unlock() {
    [60, 64, 67, 72, 76].forEach((m, i) => tone({ f: mf(m + 12), t: 0.3, g: 0.1, at: i * 0.08, wet: 1, lp: 4000 }));
  },
  spawn() {
    tone({ f: 200, f2: 900, t: 0.3, type: 'sawtooth', g: 0.08, lp: 2500 });
    noise({ f: 5000, f2: 900, t: 0.3, g: 0.12 });
  },
  press() {
    noise({ f: 200, t: 0.22, g: 0.42, ft: 'lowpass' });
    tone({ f: 75, f2: 34, t: 0.2, type: 'sine', g: 0.4 });
    noise({ f: 2600, t: 0.04, g: 0.16 });
  },
  crack() {
    noise({ f: 2200, t: 0.05, g: 0.22, q: 4 });
    noise({ f: 1700, t: 0.05, g: 0.18, at: 0.07, q: 4 });
  },
  fall() {
    noise({ f: 800, f2: 200, t: 0.2, g: 0.22 });
  },
  back() {
    clunk(0, 0.12);
  },
  heal() {
    [67, 72, 76, 79].forEach((m, i) => tone({ f: mf(m), t: 0.22, g: 0.12, type: 'triangle', at: i * 0.07, wet: 1 }));
  },
  deck() {
    clunk(0, 0.5);
    noise({ f: 1200, f2: 3800, t: 0.55, g: 0.1, at: 0.15 });
    [60, 67, 72, 76, 84].forEach((m, i) => tone({ f: mf(m), t: 0.6, g: 0.1, type: 'triangle', at: 0.3 + i * 0.09, wet: 1 }));
    clunk(0.85, 0.35);
  },
  ability() {
    clunk(0, 0.5);
    [48, 55, 60, 64, 67, 72, 76, 79, 84].forEach((m, i) => {
      tone({ f: mf(m), t: 0.9, g: 0.1, type: 'sawtooth', at: 0.15 + i * 0.085, wet: 1, lp: 2600, lp2: 700 });
      tone({ f: mf(m + 12), t: 0.5, g: 0.05, at: 0.15 + i * 0.085, wet: 1 });
    });
  },
  log() {
    clunk(0, 0.35);
    tone({ f: 1000, t: 0.3, type: 'sine', g: 0.13, at: 0.1 });
    tone({ f: 1000, t: 0.3, type: 'sine', g: 0.13, at: 0.5, wet: 1 });
  },
  gotTrack() {
    SFX.log();
    [72, 76, 79, 83].forEach((m, i) => tone({ f: mf(m), t: 0.4, g: 0.12, type: 'triangle', at: 0.3 + i * 0.09, wet: 1 }));
  },
  spool() {
    SFX.gotTrack();
  },
  mod() {
    clunk(0, 0.5);
    clunk(0.16, 0.4);
    [60, 67, 72, 79].forEach((m, i) => tone({ f: mf(m + 12), t: 0.5, g: 0.1, type: 'square', at: 0.32 + i * 0.1, wet: 1, lp: 3000 }));
  },
  guard() {
    for (const f of [660, 990]) tone({ f, f2: f * 1.4, t: 0.35, type: 'triangle', g: 0.16, wet: 1 });
  },
  echo() {
    SFX.deflect();
  },
  codex() {
    tone({ f: 1400, t: 0.05, g: 0.08 });
    tone({ f: 1900, t: 0.09, g: 0.08, at: 0.07 });
  },
  dropReady() {
    [60, 67, 72, 79].forEach((m, i) => tone({ f: mf(m + 12), t: 0.3, g: 0.11, type: 'square', lp: 3000, at: i * 0.06, wet: 1 }));
  },
  drop(d) {
    // 짧은 정적 뒤의 한 방. 곡마다 음색이 다르다
    tone({ f: 90, f2: 30, t: 0.7, type: 'sine', g: 0.6 });
    noise({ f: 400, f2: 6500, t: 0.35, g: 0.3, q: 0.8 });
    clunk(0, 0.4);
    const { notes, long = 0.32, gap = 0.07, soft, fade } = songOf(d.k).sound;
    notes.forEach((m, i) =>
      tone({
        f: mf(m),
        t: long,
        g: 0.16 / (fade ? i + 1 : 1) + 0.03,
        type: soft ? 'sine' : 'sawtooth',
        lp: 3200,
        at: i * gap,
        wet: 1,
      }),
    );
  },
  dropEnd() {
    clunk(0, 0.25);
    tone({ f: 660, f2: 220, t: 0.25, g: 0.08, type: 'triangle' });
  },
  wave() {
    tone({ f: 110, f2: 26, t: 0.5, type: 'sine', g: 0.7 });
    noise({ f: 260, f2: 60, t: 0.3, g: 0.5, ft: 'lowpass' });
  },
  shield() {
    [72, 79].forEach((m, i) => tone({ f: mf(m + 12), t: 0.3, g: 0.07, type: 'sine', at: i * 0.08, wet: 1 }));
  },
  dropBomb() {
    tone({ f: 300, f2: 120, t: 0.2, type: 'square', g: 0.12, lp: 1400 });
  },
  flow(d) {
    [0, 4, 7, 12].slice(0, d.v + 1).forEach((m, i) => tone({ f: mf(72 + m), t: 0.22, g: 0.08, type: 'triangle', at: i * 0.05, wet: 1 }));
  },
  ghost() {
    tone({ f: 880, f2: 1320, t: 0.5, a: 0.3, g: 0.06, type: 'sine', wet: 1 });
  }, // 메아리가 먼저 들린다
  comet() {
    tone({ f: 1320, f2: 330, t: 0.55, g: 0.13, type: 'sawtooth', lp: 3200, lp2: 500, wet: 1 });
    noise({ f: 2600, f2: 500, t: 0.5, g: 0.16 });
  },
  clickOn() {
    noise({ f: 3800, t: 0.02, g: 0.13 });
    tone({ f: 1900, t: 0.025, g: 0.05, type: 'square' });
  },
  hard() {
    [40, 46, 52].forEach((m, i) => tone({ f: mf(m + 12), t: 0.5, g: 0.12, type: 'sawtooth', lp: 1600, at: i * 0.09, wet: 1 }));
  },
  scarf() {
    [50, 57, 62, 66, 69, 74].forEach((m, i) => tone({ f: mf(m + 5), t: 0.7, g: 0.13, type: 'triangle', at: i * 0.09, wet: 1 }));
  },
  cell() {
    [55, 62, 67, 71, 74, 79].forEach((m, i) => tone({ f: mf(m + 5), t: 0.7, g: 0.13, type: 'triangle', at: i * 0.1, wet: 1 }));
  },
  swap({ side }) {
    noise({ f: side ? 2100 : 1500, t: 0.025, g: 0.12, q: 4 });
    tone({ f: side ? 392 : 294, t: 0.07, type: 'triangle', g: 0.07 });
  },
  dub() {
    for (const [i, f] of [262, 392, 523, 784].entries()) tone({ f, t: 0.28, type: 'triangle', g: 0.12, at: i * 0.07 });
    clunk(0, 0.5);
  },
  /** 테이프가 멎는다. 끌리듯 내려가다 뚝 끊기고, 그 뒤로는 아무 소리도 없다 */
  halt() {
    tone({ f: 420, f2: 34, t: 0.16, type: 'sawtooth', g: 0.2, lp: 2200, lp2: 180 });
    clunk(0.1, 0.5);
  },
  roll() {
    clunk(0, 0.35);
    tone({ f: 40, f2: 440, t: 0.2, type: 'sawtooth', g: 0.12, lp: 300, lp2: 2600, at: 0.03 });
  },
  perch({ x }) {
    const f = [523, 587, 659, 784, 880][Math.abs(Math.round(x)) % 5];
    tone({ f, t: 0.3, type: 'sine', g: 0.14 });
    tone({ f: f * 2.01, t: 0.12, type: 'sine', g: 0.05 });
  },
  jam() {
    for (let i = 0; i < 6; i++) noise({ f: 2600 - i * 330, t: 0.05, g: 0.26, at: i * 0.045 + i * i * 0.008, q: 5 });
    tone({ f: 150, f2: 60, t: 0.3, type: 'square', g: 0.14, lp: 700, at: 0.42 });
    clunk(0.44, 0.5);
  },
  rewStart() {
    if (rewNodes) return;
    clunk(0, 0.25);
    const o = ctx.createOscillator(),
      o2 = ctx.createOscillator(),
      g = ctx.createGain(),
      f = ctx.createBiquadFilter(),
      n = ctx.createBufferSource(),
      l = ctx.createOscillator(),
      lg = ctx.createGain();
    o.type = 'sawtooth';
    o2.type = 'square';
    o.frequency.setValueAtTime(260, ctx.currentTime);
    o.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.5);
    o.frequency.linearRampToValueAtTime(760, ctx.currentTime + 1.3);
    o2.frequency.setValueAtTime(390, ctx.currentTime);
    o2.frequency.linearRampToValueAtTime(450, ctx.currentTime + 0.5);
    o2.frequency.linearRampToValueAtTime(1150, ctx.currentTime + 1.3);
    n.buffer = noiseBuf;
    n.loop = true;
    n.playbackRate.value = 1.6;
    f.type = 'bandpass';
    f.frequency.value = 2400;
    f.Q.value = 0.8;
    l.type = 'square';
    l.frequency.value = 11;
    lg.gain.value = 0.07;
    g.gain.value = 0.085;
    l.connect(lg).connect(g.gain);
    o.connect(f);
    o2.connect(f);
    n.connect(f);
    f.connect(g).connect(sfx);
    [o, o2, n, l].forEach(x => x.start());
    rewNodes = { s: [o, o2, n, l], g };
    lp.frequency.setTargetAtTime(420, ctx.currentTime, 0.03);
  },
  rewEnd() {
    if (rewNodes) {
      rewNodes.g.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
      rewNodes.s.forEach(x => x.stop(ctx.currentTime + 0.1));
      rewNodes = null;
    }
    clunk(0, 0.4);
    lp.frequency.setTargetAtTime(9000, ctx.currentTime, 0.12);
  },
  bossStart() {
    SFX.lock();
    tone({ f: 55, f2: 220, t: 1.8, type: 'sawtooth', g: 0.25, lp: 1200, wet: 1 });
  },
  charge() {
    tone({ f: 110, f2: 880, t: 0.7, type: 'sawtooth', g: 0.12, lp: 2500 });
  },
  slam() {
    SFX.boom();
    clunk(0.02, 0.5);
  },
  beam() {
    noise({ f: 1500, f2: 5000, t: 1.9, g: 0.25, a: 0.05 });
    tone({ f: 60, t: 1.9, type: 'sawtooth', g: 0.22, lp: 900 });
  },
  bossHit() {
    tone({ f: 300, f2: 60, t: 0.2, type: 'square', g: 0.3, lp: 2000 });
    noise({ f: 3200, t: 0.1, g: 0.35 });
    tone({ f: 1200, f2: 500, t: 0.12, type: 'sawtooth', g: 0.12 });
  },
  bossDead() {
    for (let i = 0; i < 7; i++) {
      noise({ f: 1100, f2: 80, t: 0.5, g: 0.5, at: i * 0.32, ft: 'lowpass' });
      tone({ f: 500 - i * 55, f2: 40, t: 0.5, type: 'sawtooth', g: 0.15, at: i * 0.32 });
    }
    tone({ f: 700, f2: 20, t: 2.8, type: 'sawtooth', g: 0.15, lp: 3000, lp2: 100 });
  },
  ui() {
    clunk(0, 0.22);
  },
  type() {
    tone({ f: 1100 + Math.random() * 240, t: 0.018, g: 0.022, type: 'square' });
  },
  room() {},
  stand() {},
  deckMenu() {},
};
export const play = (n: EventName | UiSound, d?: object) => {
  if (ctx && ctx.state === 'running' && SFX[n])
    try {
      (SFX[n] as (d: object) => void)(d || {});
    } catch (e) {
      console.warn(n, e);
    }
};

// ---------- 음악: 악보는 구역마다, 연주는 music.ts가 맡는다
let band: ReturnType<typeof createMusic> | null = null,
  theme = 'menu',
  quiet = false;
export const setFlow = (v: number) => band?.flow(v);
/** 덱이 있는 방에서는 박자를 거두고 잔잔한 층만 남긴다 */
export const setCalm = (v: boolean) => {
  quiet = v;
  band?.calm(v);
};
/** 타이틀곡의 악기가 배경 음악에 얹힌다. 드롭 중에는 커진다. */
export const setMix = (k: SongId | null, dropping: boolean) => {
  band?.mix(k);
  if (hot === dropping) return;
  hot = dropping;
  if (!ctx) return;
  musicGain();
  lp.frequency.setTargetAtTime((dropping && k && songOf(k).sound.muffle) || 9000, ctx.currentTime, 0.12);
};
export function setTheme(t: string) {
  theme = t;
  band?.theme(t);
}
function startMusic() {
  band = createMusic(ctx, mus, noiseBuf);
  band.calm(quiet);
  band.theme(theme);
  setInterval(() => {
    if (ctx.state === 'running' && !held && musicOn) band!.run(0.2);
  }, 45);
}
