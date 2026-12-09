export function speakWord(text: string, options?: { slow?: boolean; onEnd?: () => void }) {
  const slow = options?.slow ?? false;

  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = slow ? 0.62 : 0.92;
      utterance.pitch = 1.05;

      const voices = window.speechSynthesis.getVoices();
      const frVoice = voices.find((v) => v.lang.startsWith('fr'));
      if (frVoice) {
        utterance.voice = frVoice;
      }

      if (options?.onEnd) {
        utterance.onend = () => options.onEnd?.();
        utterance.onerror = () => options.onEnd?.();
      }

      window.speechSynthesis.speak(utterance);
      playWarmTone(slow ? 392 : 523.25, 0.08);
      return;
    }
  } catch {
    // Fallback to gentle chime if SpeechSynthesis is unavailable
  }

  playWarmTone(slow ? 392 : 523.25, 0.14);
  if (options?.onEnd) {
    setTimeout(() => options.onEnd?.(), 600);
  }
}

export function playWarmTone(freq = 523.25, duration = 0.14) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, duration * 1000 + 100);
  } catch {
    // AudioContext blocked or unsupported
  }
}

export function playSuccessChime() {
  playWarmTone(523.25, 0.12);
  setTimeout(() => playWarmTone(659.25, 0.12), 90);
  setTimeout(() => playWarmTone(783.99, 0.2), 180);
}

export function playGentleHintChime() {
  playWarmTone(392, 0.12);
  setTimeout(() => playWarmTone(349.23, 0.16), 110);
}
