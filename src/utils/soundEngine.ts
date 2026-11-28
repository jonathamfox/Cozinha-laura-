// Synthesized playful kitchen sound effects + Brazilian Portuguese voice guidance

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Light, playful looping marimba-style kitchen soundtrack
// C Major pentatonic cheerful melody + soft pizzicato bass
const MELODY_NOTES: Array<number | null> = [
  523.25, 659.25, 783.99, 659.25,
  880.0, 783.99, 659.25, 587.33,
  523.25, 587.33, 659.25, 783.99,
  659.25, 587.33, 523.25, null,
  698.46, 880.0, 783.99, 659.25,
  587.33, 659.25, 523.25, 392.0,
  440.0, 523.25, 587.33, 659.25,
  587.33, 523.25, 523.25, null,
];

const BASS_NOTES: Array<number | null> = [
  261.63, null, 392.0, null,
  220.0, null, 329.63, null,
  174.61, null, 261.63, null,
  196.0, null, 261.63, null,
  174.61, null, 261.63, null,
  196.0, null, 261.63, null,
  220.0, null, 293.66, null,
  196.0, null, 261.63, null,
];

let musicTimer: number | null = null;
let musicStep = 0;
let musicPlaying = false;

function playSoftMusicNote(
  ctx: AudioContext,
  freq: number,
  duration: number,
  volume: number,
  type: OscillatorType,
): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function startBackgroundMusic(): void {
  if (typeof window === 'undefined' || musicPlaying) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  musicPlaying = true;

  const tick = () => {
    if (!musicPlaying) return;
    const currentCtx = getAudioContext();
    if (!currentCtx || currentCtx.state !== 'running') return;

    const idx = musicStep % MELODY_NOTES.length;
    const melody = MELODY_NOTES[idx];
    const bass = BASS_NOTES[idx];

    if (melody) {
      playSoftMusicNote(currentCtx, melody, 0.34, 0.038, 'sine');
    }
    if (bass) {
      playSoftMusicNote(currentCtx, bass, 0.38, 0.024, 'triangle');
    }
    musicStep = (musicStep + 1) % MELODY_NOTES.length;
  };

  tick();
  musicTimer = window.setInterval(tick, 310);
}

export function stopBackgroundMusic(): void {
  musicPlaying = false;
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function isBackgroundMusicPlaying(): boolean {
  return musicPlaying;
}

export function playPop(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

export function playChop(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Crisp wooden board tap
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.07);
  gain.gain.setValueAtTime(0.24, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.09);
}

export function playSplash(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [420, 560, 720].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = now + i * 0.035;
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, start + 0.08);
    gain.gain.setValueAtTime(0.12, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.1);
  });
}

export function playStirTick(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(290, now);
  osc.frequency.exponentialRampToValueAtTime(380, now + 0.06);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}

export function playSizzleTick(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Soft warm bubble/chime pulse during baking/frying
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(480 + Math.random() * 160, now);
  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playTimerTick(enabled: boolean, urgent = false): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Crisp mechanical kitchen-timer tick-tock; higher and punchier in final seconds
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  const baseFreq = urgent ? 980 : 720;
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.055);
  gain.gain.setValueAtTime(urgent ? 0.15 : 0.1, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

export function playOvenDing(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [1046.5, 1318.5].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const start = now + idx * 0.08;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.58);
  });
}

export function playEatBite(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [380, 520].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const start = now + idx * 0.07;
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.7, start + 0.08);
    gain.gain.setValueAtTime(0.18, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.1);
  });
}

export function playConfettiPopper(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Festive party-popper "POP!" using short filtered noise burst
  const bufferSize = Math.floor(ctx.sampleRate * 0.14);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1400, now);
  filter.Q.setValueAtTime(1.2, now);

  const popGain = ctx.createGain();
  popGain.gain.setValueAtTime(0.32, now);
  popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  noise.connect(filter);
  filter.connect(popGain);
  popGain.connect(ctx.destination);
  noise.start(now);

  // Sparkling high chimes right after the pop
  [1318.5, 1567.98, 1760.0, 2093.0].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = now + 0.05 + idx * 0.055;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.11, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.34);
  });
}

export function playVictoryFanfare(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Cheerful upbeat celebratory fanfare melody + final warm chord
  const melody: Array<{ freq: number; delay: number; dur: number; vol: number }> = [
    { freq: 523.25, delay: 0.0, dur: 0.14, vol: 0.18 },
    { freq: 659.25, delay: 0.1, dur: 0.14, vol: 0.19 },
    { freq: 783.99, delay: 0.2, dur: 0.14, vol: 0.2 },
    { freq: 1046.5, delay: 0.31, dur: 0.22, vol: 0.22 },
    { freq: 783.99, delay: 0.46, dur: 0.12, vol: 0.17 },
    { freq: 1046.5, delay: 0.58, dur: 0.62, vol: 0.24 },
  ];

  melody.forEach((n) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const start = now + n.delay;
    osc.frequency.setValueAtTime(n.freq, start);
    gain.gain.setValueAtTime(n.vol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + n.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + n.dur + 0.03);
  });

  // Final major triad shimmer
  [523.25, 659.25, 783.99].forEach((freq) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = now + 0.58;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.09, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.68);
  });
}

export type FamilyVoiceRole = 'mamae' | 'papai' | 'irmao';

function pickPortugueseVoice(
  voices: SpeechSynthesisVoice[],
  role: FamilyVoiceRole,
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;

  const ptBr = voices.filter((v) => v.lang.toLowerCase().startsWith('pt-br'));
  const ptAny = ptBr.length > 0 ? ptBr : voices.filter((v) => v.lang.toLowerCase().startsWith('pt'));
  if (ptAny.length === 0) return null;

  const femaleHint =
    /maria|luciana|leticia|francisca|fernanda|helena|vitoria|camila|raquel|thalita|giovanna|female|mulher|feminina|afs|ptd|pte/i;
  const maleHint =
    /daniel|felipe|antonio|ricardo|pedro|joao|gabriel|thiago|fabio|humberto|nicolau|male|homem|masculin|ptb|ptm/i;

  if (role === 'mamae') {
    return ptAny.find((v) => femaleHint.test(v.name)) || ptAny[0];
  }
  if (role === 'papai') {
    return (
      ptAny.find((v) => maleHint.test(v.name)) ||
      ptAny.find((v) => !femaleHint.test(v.name)) ||
      ptAny[ptAny.length > 1 ? 1 : 0]
    );
  }
  // Irmão (teenage boy): prefer a distinct male voice if multiple exist, otherwise tune pitch/rate
  const maleVoices = ptAny.filter((v) => maleHint.test(v.name));
  if (maleVoices.length > 1) return maleVoices[1];
  if (maleVoices.length === 1) return maleVoices[0];
  return ptAny[ptAny.length > 2 ? 2 : 0];
}

export function prefetchPhrases(_texts: string[], _enabled: boolean): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    // Warm up voice list on browsers that populate asynchronously
    window.speechSynthesis.getVoices();
  }
}

export function stopVoice(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export function speakPhrase(_text: string, _enabled: boolean): void {
  // General step narrator stays silent; family praise uses speakFamilyPraise
}

export function speakFamilyPraise(
  role: FamilyVoiceRole,
  text: string,
  enabled: boolean,
): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const speakNow = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      const voices = synth.getVoices();
      const chosen = pickPortugueseVoice(voices, role);
      if (chosen) {
        utterance.voice = chosen;
      }

      if (role === 'mamae') {
        // Warm feminine voice
        utterance.pitch = 1.32;
        utterance.rate = 0.98;
      } else if (role === 'papai') {
        // Deep masculine voice
        utterance.pitch = 0.65;
        utterance.rate = 0.92;
      } else {
        // Energetic teenage boy voice (lighter than father, lively cadence)
        utterance.pitch = 1.06;
        utterance.rate = 1.15;
      }

      utterance.volume = 1;
      synth.speak(utterance);
    };

    if (synth.getVoices().length === 0) {
      let triggered = false;
      const onVoices = () => {
        if (triggered) return;
        triggered = true;
        synth.removeEventListener('voiceschanged', onVoices);
        speakNow();
      };
      synth.addEventListener('voiceschanged', onVoices);
      window.setTimeout(onVoices, 180);
    } else {
      speakNow();
    }
  } catch {
    // Gracefully ignore if browser blocks speech synthesis
  }
}
