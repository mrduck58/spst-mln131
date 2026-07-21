// ============================================================
// audio.js — SFX + BGM 8-bit sinh bằng Web Audio API (không cần file)
// ============================================================

let ctx = null;
let enabled = true;
let bgmTimer = null;
let bgmGain = null;

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function isEnabled() { return enabled; }
export function setEnabled(v) {
  enabled = v;
  if (!v) stopBgm();
}

function tone(freq, dur, type = 'square', vol = 0.15, when = 0, slide = 0) {
  if (!enabled) return;
  const a = ac();
  const t0 = a.currentTime + when;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise(dur, vol = 0.12, when = 0) {
  if (!enabled) return;
  const a = ac();
  const t0 = a.currentTime + when;
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource();
  src.buffer = buf;
  const g = a.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  src.connect(g).connect(a.destination);
  src.start(t0);
}

// ---------- SFX ----------
export const sfx = {
  tick()    { tone(1800, 0.03, 'square', 0.06); },                 // kim vòng quay "cạch"
  correct() { tone(660, 0.12, 'sine', 0.2); tone(990, 0.22, 'sine', 0.2, 0.1); }, // "Ting"
  wrong()   { tone(160, 0.3, 'sawtooth', 0.22, 0, -80); noise(0.25, 0.1); },      // "Bùm"
  flip()    { noise(0.16, 0.1); tone(500, 0.1, 'triangle', 0.07); },              // "Xoẹt"
  card()    { tone(880, 0.09, 'square', 0.12); tone(1320, 0.14, 'square', 0.12, 0.08); },
  penalty() { tone(220, 0.4, 'sawtooth', 0.2, 0, -140); tone(110, 0.5, 'sawtooth', 0.16, 0.15, -40); },
  shield()  { tone(520, 0.12, 'triangle', 0.18); tone(780, 0.2, 'triangle', 0.18, 0.1); },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'square', 0.16, i * 0.14));
  },
  lose() {
    [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'square', 0.16, i * 0.2));
  },
  click() { tone(700, 0.05, 'square', 0.08); },
};

// ---------- BGM: 2 vòng lặp 8-bit ----------
// nốt: [tần số, phách] — 0 = nghỉ
const BGM = {
  menu: {
    tempo: 132,
    seq: [ // hào hùng, sáng
      [392, 1], [392, 0.5], [523, 0.5], [659, 1], [523, 1],
      [587, 1], [659, 0.5], [587, 0.5], [523, 1], [392, 1],
      [440, 1], [523, 0.5], [440, 0.5], [392, 1], [330, 1],
      [349, 1], [392, 0.5], [440, 0.5], [523, 2],
    ],
  },
  battle: {
    tempo: 168,
    seq: [ // dồn dập, hồi hộp
      [330, 0.5], [330, 0.5], [392, 0.5], [330, 0.5],
      [294, 0.5], [294, 0.5], [349, 0.5], [294, 0.5],
      [262, 0.5], [262, 0.5], [330, 0.5], [262, 0.5],
      [247, 0.5], [262, 0.5], [294, 0.5], [247, 0.5],
    ],
  },
};

let bgmName = null;

export function playBgm(name) {
  if (bgmName === name && bgmTimer) return;
  stopBgm();
  bgmName = name;
  if (!enabled) return;
  const track = BGM[name];
  if (!track) return;
  const a = ac();
  bgmGain = a.createGain();
  bgmGain.gain.value = 0.045;
  bgmGain.connect(a.destination);
  let idx = 0;
  const beat = 60 / track.tempo;
  const step = () => {
    const [freq, beats] = track.seq[idx % track.seq.length];
    const dur = beats * beat;
    if (freq > 0 && enabled) {
      const osc = a.createOscillator();
      const g = a.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(1, a.currentTime);
      g.gain.setValueAtTime(1, a.currentTime + dur * 0.7);
      g.gain.linearRampToValueAtTime(0, a.currentTime + dur * 0.92);
      osc.connect(g).connect(bgmGain);
      osc.start();
      osc.stop(a.currentTime + dur);
    }
    idx++;
    bgmTimer = setTimeout(step, dur * 1000);
  };
  step();
}

export function stopBgm() {
  if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
  if (bgmGain) { try { bgmGain.disconnect(); } catch (e) {} bgmGain = null; }
  bgmName = null;
}

export function resumeBgm() {
  if (bgmName) { const n = bgmName; bgmName = null; playBgm(n); }
}
