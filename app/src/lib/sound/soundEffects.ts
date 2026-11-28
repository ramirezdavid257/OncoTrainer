/**
 * Módulo de síntesis de audio para OncoTrainer usando Web Audio API estándar.
 * Sin dependencias externas ni archivos de audio estáticos.
 */

let audioCtx: AudioContext | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtxClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtxClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioCtxClass();
  }
  return audioCtx;
}

/**
 * Desbloquea el AudioContext de forma síncrona dentro de un gesto del usuario
 * (indispensable en navegadores móviles / tabletas iOS y Android).
 */
export function unlockAudio(): void {
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Fallback silencioso si Web Audio API no está disponible
  }
}

function withActiveContext(fn: (ctx: AudioContext) => void): void {
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => fn(ctx))
        .catch(() => {});
      return;
    }

    fn(ctx);
  } catch {
    // Silencio seguro si Web Audio API no está disponible
  }
}

function playNoteSequence(
  notes: Array<{
    freq: number;
    dur: number;
    delay: number;
    vol: number;
    type?: OscillatorType;
  }>
): void {
  withActiveContext((ctx) => {
    const base = ctx.currentTime + 0.01;
    for (const n of notes) {
      const t0 = base + n.delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = n.type || 'sine';
      osc.frequency.setValueAtTime(n.freq, t0);

      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(n.vol, t0 + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t0);
      osc.stop(t0 + n.dur + 0.015);
    }
  });
}

/**
 * Acorde ascendente vivo para respuesta correcta (~360ms).
 * C5 -> E5 -> G5.
 */
export function playSuccessSound(): void {
  playNoteSequence([
    { freq: 523.25, dur: 0.11, delay: 0, vol: 0.16, type: 'sine' },
    { freq: 659.25, dur: 0.12, delay: 0.07, vol: 0.16, type: 'sine' },
    { freq: 783.99, dur: 0.22, delay: 0.14, vol: 0.18, type: 'sine' }
  ]);
}

/**
 * Doble pulso descendente respetuoso pero claro para respuesta incorrecta (~280ms).
 */
export function playErrorSound(): void {
  playNoteSequence([
    { freq: 207.65, dur: 0.11, delay: 0, vol: 0.18, type: 'triangle' },
    { freq: 155.56, dur: 0.19, delay: 0.1, vol: 0.2, type: 'triangle' }
  ]);
}

/**
 * Tono táctil de volteo para flashcards (~65ms).
 */
export function playFlipSound(): void {
  withActiveContext((ctx) => {
    const now = ctx.currentTime + 0.005;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.055);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.07);
  });
}

/**
 * Clic táctil corto para opciones y navegación (~35ms).
 */
export function playTapSound(): void {
  withActiveContext((ctx) => {
    const now = ctx.currentTime + 0.003;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.03);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.035);
  });
}

/**
 * Fanfarria corta al ganar XP o subir de nivel al completar un capítulo (~320ms).
 */
export function playXpSound(): void {
  playNoteSequence([
    { freq: 523.25, dur: 0.09, delay: 0, vol: 0.15, type: 'sine' },
    { freq: 659.25, dur: 0.09, delay: 0.065, vol: 0.15, type: 'sine' },
    { freq: 783.99, dur: 0.1, delay: 0.13, vol: 0.16, type: 'sine' },
    { freq: 1046.5, dur: 0.24, delay: 0.195, vol: 0.18, type: 'sine' }
  ]);
}

/**
 * Fanfarria de cierre al completar una ruta entera o sesión (~420ms).
 */
export function playSessionCompleteSound(): void {
  playNoteSequence([
    { freq: 523.25, dur: 0.09, delay: 0, vol: 0.15, type: 'sine' },
    { freq: 659.25, dur: 0.09, delay: 0.065, vol: 0.15, type: 'sine' },
    { freq: 783.99, dur: 0.09, delay: 0.13, vol: 0.16, type: 'sine' },
    { freq: 1046.5, dur: 0.12, delay: 0.195, vol: 0.17, type: 'sine' },
    { freq: 1318.5, dur: 0.28, delay: 0.27, vol: 0.18, type: 'sine' }
  ]);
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
