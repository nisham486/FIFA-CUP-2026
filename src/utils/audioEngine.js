// Web Audio API Synthesizer for Stadium Ambience, Goal Horns, and Crowd Cheers

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Synthesize Epic FIFA Goal Horn
export function playGoalHorn() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Horn Oscillator 1 (Low Foghorn)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(110, now); // A2
    osc1.frequency.exponentialRampToValueAtTime(115, now + 1.5);
    gain1.gain.setValueAtTime(0.4, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 2.5);

    // Horn Oscillator 2 (Fifth Harmonic for stadium power)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(165, now); // E3
    gain2.gain.setValueAtTime(0.3, now);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 2.5);

    // Filter for stadium resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);

    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(filter);
    gain2.connect(filter);
    filter.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.5);
    osc2.stop(now + 2.5);

    // Synthesize Crowd Cheer Noise
    const bufferSize = ctx.sampleRate * 2.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(600, now);
    noiseFilter.Q.setValueAtTime(1.5, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.05, now);
    noiseGain.gain.linearRampToValueAtTime(0.25, now + 0.3);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + 2.5);
  } catch (e) {
    console.warn("Audio synthesis unavailable:", e);
  }
}

// Synthesize Stadium Ambience Drone
let ambientOsc = null;
let ambientGain = null;

export function toggleStadiumAmbience(enable) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (enable) {
      if (ambientOsc) return;
      ambientOsc = ctx.createOscillator();
      ambientGain = ctx.createGain();
      
      ambientOsc.type = 'triangle';
      ambientOsc.frequency.setValueAtTime(65, now); // Low room rumble
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(250, now);

      ambientGain.gain.setValueAtTime(0.01, now);
      ambientGain.gain.linearRampToValueAtTime(0.08, now + 2);

      ambientOsc.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(ctx.destination);

      ambientOsc.start(now);
    } else {
      if (ambientGain && ambientOsc) {
        ambientGain.gain.linearRampToValueAtTime(0.001, now + 1);
        setTimeout(() => {
          if (ambientOsc) {
            ambientOsc.stop();
            ambientOsc.disconnect();
            ambientOsc = null;
            ambientGain = null;
          }
        }, 1000);
      }
    }
  } catch (e) {
    console.warn("Ambience toggle error:", e);
  }
}

// Web Speech TTS for Accessibility Narration
export function speakMatchNarration(text, lang = 'en-US') {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // cancel previous
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1.05;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  }
}
