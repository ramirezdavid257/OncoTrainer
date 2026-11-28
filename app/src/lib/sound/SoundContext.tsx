import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import {
  playSuccessSound,
  playErrorSound,
  playFlipSound,
  playTapSound,
  playXpSound,
  playSessionCompleteSound,
  triggerHaptic,
  unlockAudio
} from './soundEffects';

interface SoundContextValue {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  playSuccess: () => void;
  playError: () => void;
  playFlip: () => void;
  playTap: () => void;
  playXp: () => void;
  playSessionComplete: () => void;
}

const SoundContext = createContext<SoundContextValue | undefined>(undefined);

const SOUND_STORAGE_KEY = 'oncotrainer_sound';

export function SoundProvider({ children }: { children: React.ReactNode }): React.ReactElement {
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved !== 'false';
    } catch {
      return true;
    }
  });

  const setSoundEnabled = useCallback((enabled: boolean) => {
    if (enabled) {
      unlockAudio();
    }
    setSoundEnabledState(enabled);
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // Ignorar
    }
  }, []);

  useEffect(() => {
    if (!soundEnabled || typeof window === 'undefined') return;
    const handleUnlock = () => {
      unlockAudio();
    };
    window.addEventListener('pointerdown', handleUnlock, { capture: true, passive: true });
    window.addEventListener('keydown', handleUnlock, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock, { capture: true });
      window.removeEventListener('keydown', handleUnlock, { capture: true });
    };
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled(!soundEnabled);
  }, [soundEnabled, setSoundEnabled]);

  const playSuccess = useCallback(() => {
    triggerHaptic('success');
    if (soundEnabled) {
      playSuccessSound();
    }
  }, [soundEnabled]);

  const playError = useCallback(() => {
    triggerHaptic('error');
    if (soundEnabled) {
      playErrorSound();
    }
  }, [soundEnabled]);

  const playFlip = useCallback(() => {
    triggerHaptic('subtle');
    if (soundEnabled) {
      playFlipSound();
    }
  }, [soundEnabled]);

  const playTap = useCallback(() => {
    triggerHaptic('subtle');
    if (soundEnabled) {
      playTapSound();
    }
  }, [soundEnabled]);

  const playXp = useCallback(() => {
    triggerHaptic('success');
    if (soundEnabled) {
      playXpSound();
    }
  }, [soundEnabled]);

  const playSessionComplete = useCallback(() => {
    triggerHaptic('success');
    if (soundEnabled) {
      playSessionCompleteSound();
    }
  }, [soundEnabled]);

  const value = useMemo(
    () => ({
      soundEnabled,
      setSoundEnabled,
      toggleSound,
      playSuccess,
      playError,
      playFlip,
      playTap,
      playXp,
      playSessionComplete
    }),
    [soundEnabled, setSoundEnabled, toggleSound, playSuccess, playError, playFlip, playTap, playXp, playSessionComplete]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSound(): SoundContextValue {
  const context = useContext(SoundContext);
  if (!context) {
    return {
      soundEnabled: true,
      setSoundEnabled: () => {},
      toggleSound: () => {},
      playSuccess: () => {},
      playError: () => {},
      playFlip: () => {},
      playTap: () => {},
      playXp: () => {},
      playSessionComplete: () => {}
    };
  }
  return context;
}
