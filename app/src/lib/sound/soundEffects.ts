/**
 * Módulo de síntesis de audio para OncoTrainer usando Web Audio API estándar.
 * Sin dependencias externas ni archivos de audio estáticos.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtxClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioCtxClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Tono ascendente corto para respuesta correcta (< 400ms).
 * Frecuencia inicial C5 (523 Hz) que asciende a G5 (784 Hz).
 */
export function playSuccessSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    // Comienza en C5 y sube a G5
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.15);

    // Envolvente de volumen suave y moderado
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.36);
  } catch {
    // Silencio seguro si Web Audio API no está disponible
  }
}

/**
 * Tono grave corto para respuesta incorrecta (~250ms).
 * Frecuencia baja ~165 Hz (E3) con armónico suave.
 */
export function playErrorSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(174.61, now); // F3
    osc.frequency.linearRampToValueAtTime(130.81, now + 0.25); // C3

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.29);
  } catch {
    // Silencio seguro
  }
}

/**
 * Tono discreto de volteo para flashcards (~40ms).
 */
export function playFlipSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  } catch {
    // Silencio seguro
  }
}

/**
 * Vibración háptica con navigator.vibrate si el dispositivo lo soporta.
 */
export function triggerHaptic(type: 'success' | 'error' | 'subtle'): void {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
  try {
    if (type === 'success') {
      navigator.vibrate(35);
    } else if (type === 'error') {
      navigator.vibrate([40, 50, 40]);
    } else if (type === 'subtle') {
      navigator.vibrate(15);
    }
  } catch {
    // Fallback silencioso
  }
}
