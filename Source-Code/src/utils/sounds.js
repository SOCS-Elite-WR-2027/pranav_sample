/**
 * Gentle offline sound effects using Web Audio API.
 * Zero external audio files needed — works 100% offline on Android WebView & browsers.
 */

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startOffset, duration, type = 'sine', volume = 0.11) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export function playTap(enabled = true) {
  if (!enabled) return;
  playTone(520, 0, 0.07, 'triangle', 0.07);
}

export function playCorrect(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.12); // C5
  playTone(659.25, 0.1, 0.16, 'triangle', 0.12); // E5
  playTone(783.99, 0.2, 0.24, 'triangle', 0.13); // G5
}

export function playWrong(enabled = true) {
  if (!enabled) return;
  playTone(300, 0, 0.16, 'sine', 0.09);
  playTone(250, 0.12, 0.22, 'sine', 0.09);
}

export function playFanfare(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => playTone(n, i * 0.1, 0.28, 'triangle', 0.13));
}
