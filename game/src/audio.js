// Tiny synthesized cues, created only after a user gesture.
let ctx = null;

export function ensureAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, when = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur);
}

export function playFind(combo) {
  tone(620 + combo * 60, 0.16, 'sine', 0.12);
  tone(930 + combo * 60, 0.22, 'sine', 0.09, 0.07);
  tone(180, 0.3, 'triangle', 0.05, 0.02); // the easel creaks as it turns
}

export function playMiss() { tone(150, 0.25, 'sawtooth', 0.05); }
export function playHint() { tone(880, 0.3, 'sine', 0.07); }
export function playAccuse(correct) {
  if (correct) { tone(523, 0.2, 'triangle', 0.1); tone(659, 0.2, 'triangle', 0.1, 0.12); tone(784, 0.4, 'triangle', 0.12, 0.24); }
  else { tone(220, 0.4, 'triangle', 0.09); tone(185, 0.5, 'triangle', 0.09, 0.18); }
}
