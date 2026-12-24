// Audio utility: Indonesian TTS narration (Web Speech API) + gentle Web Audio SFX

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

let speakTimer: number | null = null;

export function stopNarration(): void {
  if (speakTimer !== null) {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakNarration(
  text: string,
  enabled: boolean,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  stopNarration();

  // Sedikit jeda setelah cancel() agar Chrome/Edge tidak membatalkan utterance baru secara diam-diam
  speakTimer = window.setTimeout(() => {
    speakTimer = null;
    try {
      window.speechSynthesis.resume();
    } catch {
      // Abaikan jika browser tidak mendukung resume
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.92; // Tempo pelan dan ramah anak kelas III
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  }, 60);
}

function playTone(freq: number, duration: number, startTimeOffset = 0, gainPeak = 0.12, type: OscillatorType = 'sine'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startTimeOffset);

  gain.gain.setValueAtTime(0.001, ctx.currentTime + startTimeOffset);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + startTimeOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTimeOffset + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + startTimeOffset);
  osc.stop(ctx.currentTime + startTimeOffset + duration + 0.02);
}

export function playClickSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(520, 0.07, 0, 0.08, 'triangle');
}

export function playSuccessSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 0.12, 'sine'); // C5
  playTone(659.25, 0.18, 0.1, 0.12, 'sine'); // E5
  playTone(783.99, 0.25, 0.2, 0.14, 'sine'); // G5
}

export function playRetrySfx(enabled: boolean): void {
  if (!enabled) return;
  // Nada lembut netral, bukan bunyi buzzer keras
  playTone(392.0, 0.15, 0, 0.09, 'sine'); // G4
  playTone(349.23, 0.18, 0.12, 0.08, 'sine'); // F4
}

export function playFanfareSfx(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 0.12, 'triangle');
  playTone(659.25, 0.14, 0.12, 0.12, 'triangle');
  playTone(783.99, 0.16, 0.24, 0.13, 'triangle');
  playTone(1046.5, 0.4, 0.36, 0.15, 'triangle');
}
