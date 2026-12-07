/** A tiny 8-bit sound engine for the 12/4 trip page's battle: an original looping battle theme and a few effects,
 *  synthesised with WebAudio (no audio files). Nothing plays until the visitor presses a button. */

let ctx: AudioContext | null = null;
let master: GainNode;
let musicBus: GainNode;
let muted = false;

const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);

function ensure() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0.55;
    musicBus.connect(master);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, t: number, dur: number, type: OscillatorType = 'square', vol = 0.12, to?: number, bus?: AudioNode) {
  const c = ensure();
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(bus ?? master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

let noiseBuf: AudioBuffer | null = null;
function noise(t: number, dur: number, vol = 0.15, freq = 4000, bus?: AudioNode) {
  const c = ensure();
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(bus ?? master);
  s.start(t);
  s.stop(t + dur + 0.02);
}

const now = () => ensure().currentTime;

export const sfx = {
  select: () => tone(midi(84), now(), 0.06, 'square', 0.08),
  encounter: () => {
    const t = now();
    for (let i = 0; i < 6; i++) tone(midi(72 + (i % 2) * 7), t + i * 0.07, 0.07, 'square', 0.1);
    tone(midi(48), t + 0.45, 0.5, 'sawtooth', 0.12, midi(36));
  },
  whoosh: () => noise(now(), 0.25, 0.2, 1800),
  miss: () => { const t = now(); tone(midi(79), t, 0.08, 'square', 0.1); tone(midi(86), t + 0.08, 0.12, 'square', 0.1); },
  hit: () => { const t = now(); noise(t, 0.18, 0.35, 900); tone(midi(45), t, 0.25, 'square', 0.18, midi(28)); },
  drain: (steps = 6) => { const t = now(); for (let i = 0; i < steps; i++) tone(midi(76 - i), t + i * 0.06, 0.05, 'square', 0.06); },
  silk: () => { const t = now(); tone(midi(88), t, 0.3, 'triangle', 0.1, midi(100)); noise(t, 0.3, 0.08, 6000); },
  victory: () => {
    const t = now();
    [72, 76, 79, 84].forEach((n, i) => tone(midi(n), t + i * 0.12, 0.12, 'square', 0.12));
    tone(midi(84), t + 0.5, 0.5, 'square', 0.12);
    [60, 64, 67, 72].forEach((n, i) => tone(midi(n - 12), t + i * 0.12, 0.12, 'triangle', 0.18));
    tone(midi(79), t + 1.05, 0.15, 'square', 0.1);
    tone(midi(84), t + 1.2, 0.6, 'square', 0.12);
  },
};

// Battle theme: A minor, 168 bpm, 4 bars of 8th notes (0 = rest), looped. Original.
const LEAD = [
  69, 0, 72, 0, 76, 0, 81, 0, 79, 0, 76, 0, 74, 0, 72, 0,
  77, 0, 76, 0, 72, 0, 69, 0, 71, 0, 72, 0, 74, 0, 71, 0,
  69, 0, 72, 0, 76, 0, 81, 0, 83, 0, 81, 0, 79, 0, 76, 0,
  77, 0, 81, 0, 79, 0, 76, 0, 76, 76, 0, 76, 0, 0, 80, 0,
];
const BASS = [45, 57, 45, 57, 45, 57, 45, 57, 41, 53, 41, 53, 43, 55, 43, 55, 45, 57, 45, 57, 45, 57, 45, 57, 41, 53, 43, 55, 40, 52, 40, 52];
const STEP = 60 / 168 / 2; // one 8th note
let timer = 0;
let step = 0;
let nextAt = 0;

export function music(on: boolean) {
  if (!on) { clearInterval(timer); timer = 0; return; }
  if (timer) return;
  const c = ensure();
  step = 0;
  nextAt = c.currentTime + 0.05;
  timer = window.setInterval(() => {
    while (nextAt < c.currentTime + 0.12) {
      const s = step % 64;
      const n = LEAD[s];
      if (n) tone(midi(n), nextAt, STEP * 0.9, 'square', 0.07, undefined, musicBus);
      if (s % 2 === 0) tone(midi(BASS[s / 2]), nextAt, STEP * 1.8, 'triangle', 0.16, undefined, musicBus);
      if (s % 4 === 0) tone(110, nextAt, 0.12, 'sine', 0.3, 40, musicBus); // kick
      if (s % 8 === 4) noise(nextAt, 0.12, 0.18, 2500, musicBus); // snare
      noise(nextAt, 0.03, 0.05, 9000, musicBus); // hat
      nextAt += STEP;
      step++;
    }
  }, 25);
}

/** The "to be continued" sting (original): a walking bass in E minor that climbs toward the freeze frame,
 *  a hit on the freeze, then a short falling tail. `hitIn` = seconds until the freeze. Returns a stop function. */
export function sting(hitIn: number) {
  const c = ensure();
  const bus = c.createGain();
  bus.connect(master);
  const hit = c.currentTime + Math.max(0.3, hitIn);
  const RIFF = [40, 40, 52, 40, 43, 45, 47, 50, 52, 50, 47, 45, 47, 0, 50, 51];
  const step = 0.11;
  const start = hit - RIFF.length * step;
  RIFF.forEach((n, i) => {
    const t = start + i * step;
    if (t < c.currentTime) return;
    if (n) tone(midi(n), t, step * 0.85, 'sawtooth', 0.11, undefined, bus);
    if (i % 2 === 0) noise(t, 0.03, 0.05, 9000, bus);
    if (i % 4 === 0) tone(110, t, 0.1, 'sine', 0.22, 40, bus);
  });
  [52, 55, 59, 64].forEach((n) => tone(midi(n), hit, 1.4, 'square', 0.05, undefined, bus));
  tone(midi(40), hit, 1.2, 'sawtooth', 0.14, midi(28), bus);
  noise(hit, 0.9, 0.2, 5000, bus);
  [71, 67, 64, 59].forEach((n, i) => tone(midi(n), hit + 1.1 + i * 0.16, 0.22, 'triangle', 0.1, undefined, bus));
  return () => { bus.gain.setTargetAtTime(0, c.currentTime, 0.03); setTimeout(() => bus.disconnect(), 300); };
}

export function setMuted(m: boolean) {
  muted = m;
  if (ctx) master.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.02);
}
export const isMuted = () => muted;
