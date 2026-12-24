/**
 * 배경 음악 엔진. 악보(engine/types.ts의 SongScore)를 읽어 악기를 합성한다. 음원 파일은 없다.
 *
 * 무늬 읽는 법 (한 글자 = 16분음표, |는 마디 구분)
 *   화음 악기: x 치기, x--- 길게, '-' 하나뿐이면 마디 내내
 *   베이스:    r 근음, o 한 옥타브 위, f 5도, t 화음의 셋째 음, l 다음 마디로 이끄는 음, - 늘이기
 *   분산화음:  0~9 화음의 몇 번째 음 (넘치면 한 옥타브 위)
 *   타악기:    x 세게, , 여리게, o 열린 소리
 */
import { type Note, readMel } from '../engine/score.ts';
import type { SongId, SongPart, SongScore } from '../engine/types.ts';
import { STORY_SONGS } from '../story/songs.ts';
import { ZONES } from '../zones/index.ts';

export const SONGBOOK: Record<string, SongScore> = {
  ...Object.fromEntries(Object.values(ZONES).map(z => [z.id, z.song])),
  ...STORY_SONGS,
};
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

type Play = (t: number, m: number, len: number, g: number, o: AudioNode) => void;

/** 악기들. ctx가 정해져야 만들 수 있어서 함수로 감싼다 */
function instruments(ctx: BaseAudioContext, noise: AudioBuffer) {
  const env = (t: number, g: number, a: number, len: number, rel: number, hold = false) => {
    const n = ctx.createGain(),
      e = t + Math.max(len, a + 0.01);
    n.gain.setValueAtTime(0, t);
    n.gain.linearRampToValueAtTime(g, t + a);
    if (hold) {
      n.gain.setValueAtTime(g, e);
      n.gain.exponentialRampToValueAtTime(0.0004, e + rel);
    } else n.gain.exponentialRampToValueAtTime(0.0004, t + a + rel);
    return { n, end: hold ? e + rel : t + a + rel };
  };
  const osc = (type: OscillatorType, f: number, t: number, end: number, to: AudioNode, det = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (det) o.detune.value = det;
    o.connect(to);
    o.start(t);
    o.stop(end + 0.02);
    return o;
  };
  const filt = (type: BiquadFilterType, f: number, q: number, to: AudioNode) => {
    const n = ctx.createBiquadFilter();
    n.type = type;
    n.frequency.value = f;
    n.Q.value = q;
    n.connect(to);
    return n;
  };
  const lfo = (f: number, depth: number, t: number, end: number, to: AudioParam, delay = 0) => {
    const l = ctx.createOscillator(),
      g = ctx.createGain();
    l.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(depth, t + delay + 0.01);
    l.connect(g).connect(to);
    l.start(t);
    l.stop(end + 0.02);
  };
  /** 주파수 변조 한 쌍: 종, 전기 피아노, 쇳소리의 바탕 */
  const fm = (t: number, f: number, ratio: number, depth: number, md: number, g: number, a: number, rel: number, o: AudioNode) => {
    const e = env(t, g, a, 0, rel),
      m = ctx.createGain(),
      c = osc('sine', f, t, e.end, e.n);
    m.gain.setValueAtTime(f * depth, t);
    m.gain.exponentialRampToValueAtTime(Math.max(0.01, f * depth * 0.02), t + md);
    osc('sine', f * ratio, t, e.end, m);
    m.connect(c.frequency);
    e.n.connect(o);
  };
  const hiss = (t: number, f: number, type: BiquadFilterType, q: number, g: number, rel: number, o: AudioNode, a = 0.002, f2 = 0) => {
    const e = env(t, g, a, 0, rel),
      n = ctx.createBufferSource(),
      l = filt(type, f, q, e.n);
    if (f2) {
      l.frequency.setValueAtTime(f, t);
      l.frequency.exponentialRampToValueAtTime(f2, t + rel);
    }
    n.buffer = noise;
    n.connect(l);
    e.n.connect(o);
    n.start(t, Math.random() * 1.5);
    n.stop(e.end + 0.02);
  };
  const drop = (t: number, f: number, f2: number, dt: number, g: number, rel: number, o: AudioNode, type: OscillatorType = 'sine') => {
    const e = env(t, g, 0.002, 0, rel),
      n = osc(type, f, t, e.end, e.n);
    n.frequency.exponentialRampToValueAtTime(f2, t + dt);
    e.n.connect(o);
  };
  /** 톱니파를 여러 겹 깔고 걸러 내는 소리 */
  const saws = (
    t: number,
    m: number,
    len: number,
    g: number,
    o: AudioNode,
    { a = 0.02, rel = 0.2, cut = 1800, cut2 = 900, q = 1, det = [-7, 7], type = 'sawtooth' as OscillatorType } = {},
  ) => {
    const e = env(t, g, a, len, rel, true),
      f = filt('lowpass', cut, q, e.n);
    f.frequency.setValueAtTime(cut, t);
    f.frequency.exponentialRampToValueAtTime(cut2, t + Math.max(0.05, len));
    for (const d of det) osc(type, hz(m), t, e.end, f, d);
    e.n.connect(o);
  };

  const tuned: Record<string, Play> = {
    epiano: (t, m, l, g, o) => {
      fm(t, hz(m), 1, 1.3, 0.35, g, 0.004, 0.5 + l * 1.3, o);
      fm(t, hz(m), 14, 0.12, 0.06, g * 0.5, 0.002, 0.12, o);
    },
    clav: (t, m, _l, g, o) => saws(t, m, 0.05, g, o, { a: 0.002, rel: 0.09, cut: 3600, cut2: 700, q: 6, det: [0], type: 'square' }),
    whistle: (t, m, l, g, o) => {
      const e = env(t, g, 0.035, l * 0.9, 0.12, true),
        n = osc('triangle', hz(m), t, e.end, e.n);
      n.frequency.setValueAtTime(hz(m) * 0.965, t);
      n.frequency.exponentialRampToValueAtTime(hz(m), t + 0.05);
      lfo(5.4, hz(m) * 0.009, t, e.end, n.frequency, 0.28);
      e.n.connect(o);
      hiss(t, hz(m) * 2, 'bandpass', 9, g * 0.35, 0.08 + l * 0.4, o, 0.02);
    },
    chip: (t, m, l, g, o) => saws(t, m, l * 0.75, g, o, { a: 0.003, rel: 0.06, cut: 5200, cut2: 1700, q: 2, det: [0], type: 'square' }),
    digi: (t, m, l, g, o) => saws(t, m + 12, l * 0.5, g, o, { a: 0.002, rel: 0.09, cut: 4300, cut2: 900, q: 5, det: [0], type: 'square' }),
    saw: (t, m, l, g, o) => saws(t, m, l * 0.85, g, o, { a: 0.006, rel: 0.1, cut: 4600, cut2: 2400, q: 1.5, det: [-9, 0, 9] }),
    /** 주선율: 두툼한 톱니와 네모파에, 길게 끌면 떨림이 붙는다 */
    hero: (t, m, l, g, o) => {
      const e = env(t, g, 0.008, l * 0.88, 0.08, true),
        f = filt('lowpass', 5200, 1.2, e.n),
        n = osc('sawtooth', hz(m), t, e.end, f, -6),
        q = osc('square', hz(m), t, e.end, f, 6);
      f.frequency.setValueAtTime(5200, t);
      f.frequency.exponentialRampToValueAtTime(2600, t + Math.max(0.06, l));
      if (l > 0.28) for (const w of [n, q]) lfo(5.6, hz(m) * 0.008, t, e.end, w.frequency, 0.3);
      e.n.connect(o);
    },
    brass: (t, m, l, g, o) => saws(t, m, l * 0.85, g, o, { a: 0.045, rel: 0.14, cut: 2600, cut2: 1300, q: 1.2, det: [-6, 6, 1200] }),
    organ: (t, m, l, g, o) => {
      const e = env(t, g, 0.02, l * 0.85, 0.09, true);
      for (const [k, v] of [
        [1, 1],
        [2, 0.6],
        [3, 0.35],
        [4, 0.25],
        [0.5, 0.4],
      ]) {
        const p = ctx.createGain();
        p.gain.value = v;
        p.connect(e.n);
        osc('sine', hz(m) * k, t, e.end, p, k === 2 ? 6 : 0);
      }
      e.n.connect(o);
    },
    musicbox: (t, m, _l, g, o) => {
      fm(t, hz(m + 12), 3.98, 0.9, 0.05, g, 0.001, 1.5, o);
      fm(t, hz(m), 1, 0, 0.1, g * 0.35, 0.002, 0.9, o);
      hiss(t, 6200, 'bandpass', 4, g * 0.3, 0.015, o);
    },
    marimba: (t, m, _l, g, o) => {
      fm(t, hz(m), 3.93, 0.55, 0.045, g, 0.002, 0.55, o);
      drop(t, hz(m - 12), hz(m - 12), 0.1, g * 0.35, 0.3, o);
    },
    piano: (t, m, l, g, o) => {
      const rel = 1.6 + l * 0.5;
      for (const [k, v, d] of [
        [1, 1, 1],
        [2, 0.42, 0.7],
        [3, 0.2, 0.45],
        [4, 0.12, 0.3],
        [6, 0.05, 0.18],
      ]) {
        const e = env(t, g * v, 0.003, 0, rel * d);
        osc('sine', hz(m) * k * (1 + k * k * 0.0002), t, e.end, e.n);
        e.n.connect(o);
      }
      hiss(t, 1400, 'bandpass', 1, g * 0.2, 0.03, o); // 건반이 바닥에 닿는 소리
    },
    glass: (t, m, _l, g, o) => fm(t, hz(m + 12), 2.76, 0.25, 0.3, g, 0.012, 1.4, o),
    glassPad: (t, m, l, g, o) => saws(t, m, l, g, o, { a: l * 0.35, rel: l * 0.3, cut: 900, cut2: 2600, det: [-10, 10] }),
    deep: (t, m, l, g, o) => saws(t, m - 12, l, g, o, { a: l * 0.3, rel: l * 0.3, cut: 420, cut2: 300, det: [-6, 6] }),
    choir: (t, m, l, g, o) => {
      // 모음 '아'의 공명 두 곳만 남긴다
      const e = env(t, g, l * 0.28, l * 0.85, l * 0.35, true),
        f1 = filt('bandpass', 760, 3, e.n),
        f2 = filt('bandpass', 1180, 5, e.n);
      for (const d of [-11, 4, 12]) {
        const n = osc('sawtooth', hz(m), t, e.end, f1, d);
        n.connect(f2);
        lfo(4.6 + d * 0.05, hz(m) * 0.004, t, e.end, n.frequency, 0.5);
      }
      e.n.connect(o);
    },
    theremin: (t, m, l, g, o) => {
      const e = env(t, g, 0.13, l * 0.95, 0.3, true),
        n = osc('sine', hz(m), t, e.end, e.n);
      n.frequency.setValueAtTime(hz(m - 2), t);
      n.frequency.exponentialRampToValueAtTime(hz(m), t + 0.16);
      lfo(5.8, hz(m) * 0.013, t, e.end, n.frequency, 0.35);
      const h = ctx.createGain();
      h.gain.value = 0.16;
      h.connect(e.n);
      osc('triangle', hz(m + 12), t, e.end, h);
      e.n.connect(o);
    },
    drip: (t, m, _l, g, o) => {
      const f = hz(m + 12);
      drop(t, f * 0.55, f * 1.25, 0.05, g, 0.16, o);
      drop(t + 0.07, f * 0.8, f * 1.5, 0.04, g * 0.4, 0.1, o);
    },
    blip: (t, m, _l, g, o) => drop(t, hz(m + 24), hz(m + 24), 0.05, g, 0.06, o, 'square'),
  };
  const bass: Record<string, Play> = {
    slap: (t, m, l, g, o) => {
      saws(t, m, l * 0.8, g * 0.8, o, { a: 0.003, rel: 0.07, cut: 2400, cut2: 280, q: 4, det: [0] });
      drop(t, hz(m), hz(m), 0.1, g * 0.8, 0.14 + l, o);
      hiss(t, 2600, 'bandpass', 2, g * 0.22, 0.02, o);
    },
    acid: (t, m, l, g, o) => saws(t, m, l * 0.7, g, o, { a: 0.003, rel: 0.05, cut: 1500, cut2: 190, q: 9, det: [0] }),
    grind: (t, m, l, g, o) => {
      saws(t, m, l * 0.8, g * 0.8, o, { a: 0.003, rel: 0.05, cut: 1700, cut2: 420, q: 3, det: [-14, 14], type: 'square' });
      drop(t, hz(m), hz(m), 0.1, g, 0.08 + l * 0.7, o);
    },
    tuba: (t, m, l, g, o) => {
      saws(t, m, l * 0.55, g * 0.5, o, { a: 0.03, rel: 0.14, cut: 520, cut2: 260, det: [0] });
      drop(t, hz(m), hz(m), 0.1, g * 0.7, 0.2 + l * 0.6, o);
    },
    dub: (t, m, l, g, o) => {
      const e = env(t, g, 0.012, l * 0.9, 0.12, true);
      osc('sine', hz(m), t, e.end, e.n);
      const h = ctx.createGain();
      h.gain.value = 0.18;
      h.connect(e.n);
      osc('triangle', hz(m + 12), t, e.end, h);
      e.n.connect(o);
    },
    deepBass: (t, m, l, g, o) => {
      const e = env(t, g, 0.08, l * 0.8, 0.4, true);
      osc('triangle', hz(m), t, e.end, filt('lowpass', 420, 1, e.n));
      e.n.connect(o);
    },
  };
  const drums: Record<string, (t: number, g: number, o: AudioNode, open?: boolean) => void> = {
    kick: (t, g, o) => {
      drop(t, 155, 44, 0.09, g, 0.24, o);
      hiss(t, 3000, 'highpass', 1, g * 0.12, 0.012, o);
    },
    thud: (t, g, o) => drop(t, 95, 48, 0.12, g, 0.3, o),
    snare: (t, g, o) => {
      hiss(t, 2100, 'bandpass', 0.7, g, 0.15, o);
      drop(t, 230, 150, 0.05, g * 0.7, 0.09, o, 'triangle');
    },
    clap: (t, g, o) => {
      for (const d of [0, 0.011, 0.024]) hiss(t + d, 1500, 'bandpass', 1.4, g * 0.8, d ? 0.16 : 0.03, o);
    },
    hat: (t, g, o, open) => hiss(t, 8200, 'highpass', 1, g, open ? 0.26 : 0.045, o),
    crash: (t, g, o) => {
      hiss(t, 5200, 'highpass', 0.6, g, 0.9, o);
      hiss(t, 9000, 'bandpass', 1.2, g * 0.8, 0.5, o);
    },
    rim: (t, g, o) => {
      drop(t, 820, 800, 0.02, g, 0.035, o, 'triangle');
      hiss(t, 1800, 'bandpass', 3, g * 0.6, 0.03, o);
    },
    ratchet: (t, g, o) => {
      hiss(t, 3400, 'bandpass', 7, g * 1.6, 0.016, o);
      hiss(t + 0.03, 2500, 'bandpass', 7, g, 0.014, o);
    },
    chain: (t, g, o) => {
      for (let i = 0; i < 5; i++) hiss(t + i * 0.035, 2600 + i * 420, 'bandpass', 9, g, 0.05, o);
    },
    tom: (t, g, o) => drop(t, 118, 62, 0.16, g, 0.5, o),
    anvil: (t, g, o) => {
      fm(t, 523, 1.47, 2.4, 0.4, g, 0.001, 0.55, o);
      fm(t, 1187, 1.83, 1.2, 0.2, g * 0.6, 0.001, 0.3, o);
    },
    pipe: (t, g, o) => fm(t, 262, 2.31, 1.9, 0.06, g, 0.001, 0.11, o),
    heart: (t, g, o) => drop(t, 66, 38, 0.1, g, 0.24, o),
  };
  return { tuned, bass, drums, osc, env, drop, hiss };
}

interface Layer {
  part: SongPart;
  name: string;
  lead: boolean;
  bus: GainNode;
  bars: string[];
}
interface Track {
  id: string;
  s: SongScore;
  out: GainNode;
  layers: Layer[];
  mel: Record<string, Note[]>;
  mel2: Record<string, Note[]>;
  /** 도입부의 길이(칸). 되풀이할 때는 건너뛴다 */
  head: number;
  steps: number;
  total: number;
  /** 마디 → 그 마디가 속한 도막 */
  at: { f: SongScore['form'][number]; bar: number }[];
}

export function createMusic(ctx: BaseAudioContext, speaker: AudioNode, noise: AudioBuffer) {
  // 모든 곡이 테이프를 지난다: 음높이가 아주 조금 느리게 일렁인다
  const dest = ctx.createDelay(0.1),
    wow = ctx.createOscillator(),
    depth = ctx.createGain();
  dest.delayTime.value = 0.012;
  wow.frequency.value = 0.62;
  depth.gain.value = 0.0007;
  wow.connect(depth).connect(dest.delayTime);
  wow.start();
  dest.connect(speaker);
  const inst = instruments(ctx, noise);
  // 잔향: 어두워지며 사라지는 잡음 한 벌
  const ir = ctx.createBuffer(2, ctx.sampleRate * 2.6, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    let y = 0;
    for (let i = 0; i < d.length; i++) {
      const k = i / d.length;
      y += (Math.random() * 2 - 1 - y) * (0.75 - k * 0.62);
      d[i] = y * (1 - k) ** 3.2;
    }
  }
  const verb = ctx.createConvolver(),
    verbIn = ctx.createGain(),
    verbOut = ctx.createGain(),
    echo = ctx.createDelay(1.5),
    fb = ctx.createGain(),
    tone = ctx.createBiquadFilter();
  verb.buffer = ir;
  verbOut.gain.value = 0;
  verbIn.connect(verb).connect(verbOut).connect(dest);
  fb.gain.value = 0.42;
  tone.type = 'lowpass';
  tone.frequency.value = 2400;
  echo.connect(tone).connect(fb).connect(echo);
  tone.connect(dest);
  tone.connect(verbIn);

  let track: Track | null = null,
    si = 0,
    next = 0,
    calm = false,
    flow = 0,
    mix: SongId | null = null;

  function load(id: string): Track {
    const s = SONGBOOK[id],
      out = ctx.createGain(),
      steps = s.steps ?? 16;
    out.connect(dest);
    const layer = (name: string, part: SongPart, lead: boolean): Layer => {
      const bus = ctx.createGain(),
        pan = ctx.createStereoPanner();
      bus.gain.value = calm && !part.calm ? 0 : 1;
      pan.pan.value = part.pan ?? 0;
      bus.connect(pan).connect(out);
      for (const [v, to] of [
        [part.echo, echo],
        [part.wet, verbIn],
      ] as const) {
        if (!v) continue;
        const g = ctx.createGain();
        g.gain.value = v;
        pan.connect(g).connect(to);
      }
      return { part, name, lead, bus, bars: part.p.split('|') };
    };
    return {
      id,
      s,
      out,
      steps,
      layers: [...Object.entries(s.parts).map(([n, p]) => layer(n, p, false)), ...s.lead.map(p => layer('lead', p, true))],
      mel: Object.fromEntries(Object.entries(s.mel).map(([k, m]) => [k, readMel(m).notes])),
      mel2: Object.fromEntries(Object.entries(s.mel2 ?? {}).map(([k, m]) => [k, readMel(m).notes])),
      head: s.form.reduce((a, f) => a + (f.once ? s.ch[f.c].length : 0), 0) * steps,
      total: s.form.reduce((a, f) => a + s.ch[f.c].length, 0) * steps,
      at: s.form.flatMap(f => s.ch[f.c].map((_, bar) => ({ f, bar }))),
    };
  }
  function theme(id: string) {
    if (!SONGBOOK[id] || track?.id === id) return;
    const t = ctx.currentTime;
    if (track) {
      const old = track.out;
      old.gain.setTargetAtTime(0, t, 0.16);
      setTimeout(() => old.disconnect(), 3000);
    }
    track = load(id);
    si = 0;
    next = Math.max(next, t + 0.12);
    verbOut.gain.setTargetAtTime(track.s.room * 0.9, t, 0.2);
    echo.delayTime.setTargetAtTime(Math.min(1.4, 45 / track.s.bpm), t, 0.05); // 점8분음표
  }
  function step(t0: number) {
    const { s, steps, layers, mel, mel2, at, head, total } = track!,
      sec = 15 / s.bpm,
      pos = si < total ? si : head + ((si - head) % (total - head)),
      bar = Math.floor(pos / steps),
      st = pos % steps,
      { f, bar: fb0 } = at[bar],
      up0 = f.up ?? 0,
      c = s.ch[f.c][fb0].map(q => q + up0),
      after = at[bar + 1] ?? at[head / steps],
      cn = s.ch[after.f.c][after.bar].map(q => q + (after.f.up ?? 0)),
      last = fb0 === s.ch[f.c].length - 1,
      up = c.slice(1),
      t = t0 + (st % 2 ? sec * (s.swing ?? 0) : 0),
      tone = (i: number) => up[i % up.length] + 12 * Math.floor(i / up.length),
      soft = 0.94 + Math.random() * 0.12;
    for (const L of layers) {
      const { part } = L,
        g = (part.g ?? 0.1) * soft,
        oct = (part.oct ?? 0) * 12;
      if (f.off?.includes(L.name) || (calm && !part.calm)) continue;
      if (L.lead) {
        if (!f.m) continue;
        const want = fb0 * steps + st - (part.lag ?? 0);
        for (const n of (part.counter ? mel2[f.m] : mel[f.m]) ?? []) {
          if (n.at !== want) continue;
          let m = n.n + up0;
          if (part.harm) {
            // 선율보다 3도 넘게 낮은 화음 음 가운데 가장 가까운 것
            let k = m - 3;
            while (k > m - 12 && !up.some(q => (k - q + 120) % 12 === 0)) k--;
            m = k;
          }
          inst.tuned[part.inst](t, m + oct + (part.det ?? 0) / 100, n.len * sec, g, L.bus);
        }
        continue;
      }
      const bars = L.bars,
        p = part.inst === 'morse' ? part.p : bars[fb0 % bars.length];
      if (part.inst === 'morse') {
        // 네 마디에 걸친 신호. 이어진 '-'가 한 음이다
        const k = pos % p.length;
        if (p[k] !== '-' || p[k - 1] === '-') continue;
        let n = 1;
        while (p[k + n] === '-') n++;
        const e = inst.env(t0, g, 0.004, n * sec * 0.95, 0.02, true);
        inst.osc('sine', 1046, t0, e.end, e.n);
        e.n.connect(L.bus);
        continue;
      }
      if (p === '-') {
        if (st === 0) for (const m of up) inst.tuned[part.inst](t, m + oct, steps * sec, g, L.bus);
        continue;
      }
      const ch = p[st];
      if (!ch || ch === '.' || ch === '-') continue;
      let n = 1;
      while (p[st + n] === '-') n++;
      // 북이 몰아치는 마지막 박에는 원래 무늬를 쉰다
      if (f.fill && last && st >= steps - 4 && inst.drums[part.inst] && part.inst !== 'hat') continue;
      if (inst.drums[part.inst]) inst.drums[part.inst](t, ch === ',' ? g * 0.32 : g, L.bus, ch === 'o');
      else if (inst.bass[part.inst]) {
        const r = c[0],
          m = ch === 'o' ? r + 12 : ch === 'f' ? r + 7 : ch === 't' ? up[1] - 24 : ch === 'l' ? cn[0] - 1 : r;
        inst.bass[part.inst](t, m + oct, Math.max(n, 1.3) * sec, g, L.bus);
      } else if (ch === 'x') for (const m of up) inst.tuned[part.inst](t, m + oct, n * sec, g, L.bus);
      else inst.tuned[part.inst](t, tone(Number(ch)) + oct, n * sec, g, L.bus);
    }
    if (!calm && s.parts.snare) {
      if (f.fill && last && st >= steps - 4) {
        inst.drums.snare(t, 0.2 + (st - steps + 4) * 0.05, track!.out);
        if (st % 2 === 0) inst.drums.tom(t, 0.3, track!.out);
      }
      if (st === 0 && fb0 === 0 && !f.off?.includes('snare')) inst.drums.crash(t, 0.1, track!.out);
    }
    extra(t, st, c, up, sec, steps);
  }
  /** 녹음 레벨이 오를수록 곡이 두꺼워지고, 끼운 타이틀곡마다 악기 한 겹이 더해진다 */
  function extra(t: number, st: number, c: number[], up: number[], sec: number, steps: number) {
    const o = track!.out,
      beat = steps === 12 ? 4 : 8,
      { tuned, bass, drums, drop } = inst,
      cn = (i: number) => up[i % up.length];
    if (!calm) {
      if (flow >= 1 && st % 4 === 2) drums.hat(t, 0.07, o, false);
      if (flow >= 2 && st % 2 === 0) tuned.digi(t, cn(si >> 1) + 12, sec, 0.028, o);
      if (flow >= 3) {
        if (st % 4 === 0) drums.kick(t, 0.3, o);
        if (st % 8 === 4) drums.clap(t, 0.16, o);
      }
    }
    if (mix === 'up') {
      drums.hat(t, 0.06, o, false);
      if (st % 4 === 2) tuned.chip(t, cn(si >> 2) + 24, sec, 0.03, o);
    }
    if (mix === 'bass' && st % 4 !== 3) bass.grind(t, c[0], sec * 1.5, 0.12, o);
    if (mix === 'magnet' && st % 3 === 0) tuned.glass(t, cn((si / 3) | 0) + 12, sec, 0.06, o);
    if (mix === 'cancel' && st === 0) for (const m of up) tuned.deep(t, m + 12, steps * sec, 0.03, o);
    if (mix === 'echo' && st % 8 === 0) for (let i = 0; i < 4; i++) tuned.chip(t + i * sec * 1.5, cn(si >> 3) + 24, sec, 0.06 / (i + 1), o);
    if (mix === 'lull' && st % beat === 0) tuned.musicbox(t, cn(si >> 2) + 12, sec * 4, 0.08, o);
    if (mix === 'blank' && st === 0) drop(t, 60, 40, 0.2, 0.2, 0.5, o);
  }
  return {
    theme,
    /** 지금부터 ahead초 뒤까지의 음을 예약한다 */
    run(ahead: number) {
      if (!track) return;
      const t = ctx.currentTime;
      if (next < t - 0.5) next = t + 0.05;
      while (next < t + ahead) {
        step(Math.max(next, t));
        next += 15 / track.s.bpm;
        si++;
      }
    },
    calm(v: boolean) {
      if (v === calm) return;
      calm = v;
      for (const L of track?.layers ?? []) L.bus.gain.setTargetAtTime(v && !L.part.calm ? 0 : 1, ctx.currentTime, v ? 0.7 : 0.25);
    },
    flow(v: number) {
      flow = v;
    },
    mix(k: SongId | null) {
      mix = k;
    },
  };
}
