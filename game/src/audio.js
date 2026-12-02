// Procedural WebAudio: every sound is synthesized, no audio files.
// A short clang for the forge, a chime for coins, a fanfare for a fulfilled
// order, a dull thud for a wrong word, a tick when patience runs low.
export function createAudio() {
  let ctx = null;
  let muted = false;

  function context() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, gain, when = 0) {
    if (muted) return;
    const ac = context();
    if (!ac) return;
    const t0 = ac.currentTime + when;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    setMuted(value) { muted = value; },
    isMuted() { return muted; },
    click() { tone(660, 0.06, 'triangle', 0.12); },
    clang() {
      tone(220, 0.25, 'square', 0.10);
      tone(331, 0.35, 'triangle', 0.14, 0.02);
    },
    coin() {
      tone(988, 0.12, 'sine', 0.16);
      tone(1319, 0.22, 'sine', 0.16, 0.09);
    },
    fanfare() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, 'triangle', 0.15, i * 0.09));
    },
    wrong() { tone(140, 0.3, 'sawtooth', 0.10); },
    tick() { tone(1200, 0.04, 'square', 0.06); },
    melt() {
      tone(180, 0.4, 'sawtooth', 0.07);
      tone(90, 0.5, 'triangle', 0.08, 0.05);
    },
  };
}
