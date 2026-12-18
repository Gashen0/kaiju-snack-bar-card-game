// Kaiju Snack Bar — tiny WebAudio kitchen: sizzles, pops, chomps, fanfares.
// No audio files; every sound is synthesized and respects the mute toggle.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.16, slideTo = null, delay = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function noise(dur, gain = 0.12, freq = 1800, delay = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + delay;
  const len = Math.max(1, Math.floor(a.sampleRate * dur));
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource(); src.buffer = buf;
  const filter = a.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const g = a.createGain(); g.gain.value = gain;
  src.connect(filter).connect(g).connect(a.destination);
  src.start(t);
}

export const sfx = {
  deal() { noise(0.09, 0.10, 2600); },
  play() { noise(0.16, 0.16, 3200); tone(520, 0.12, 'triangle', 0.12, 880); },
  chain(step) { tone(440 + step * 160, 0.16, 'square', 0.08, 660 + step * 220); },
  craved() { [660, 880, 1320].forEach((f, i) => tone(f, 0.14, 'triangle', 0.13, null, i * 0.06)); },
  block() { tone(220, 0.14, 'triangle', 0.14, 160); noise(0.08, 0.08, 900); },
  heal() { [523, 659, 784].forEach((f, i) => tone(f, 0.16, 'sine', 0.11, null, i * 0.07)); },
  chomp() { noise(0.2, 0.22, 500); tone(140, 0.22, 'sawtooth', 0.12, 60); },
  hurt() { tone(300, 0.2, 'sawtooth', 0.12, 120); },
  gobble() { [300, 380, 300, 460].forEach((f, i) => tone(f, 0.11, 'triangle', 0.12, f * 1.3, i * 0.09)); },
  click() { tone(700, 0.06, 'triangle', 0.08); },
  denied() { tone(180, 0.16, 'square', 0.09, 130); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.24, 'triangle', 0.15, null, i * 0.13)); noise(0.5, 0.05, 5000, 0.2); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.13, null, i * 0.18)); },
};
