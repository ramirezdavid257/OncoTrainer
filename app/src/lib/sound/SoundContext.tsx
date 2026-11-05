import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import {
  playSuccessSound,
  playErrorSound,
  playFlipSound,
  triggerHaptic
} from './soundEffects';

interface SoundContextValue {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  playSuccess: () => void;
  playError: () => void;
  playFlip: () => void;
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
    setSoundEnabledState(enabled);
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // Ignorar
    }
  }, []);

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

  const value = useMemo(
    () => ({
      soundEnabled,
      setSoundEnabled,
      toggleSound,
      playSuccess,
      playError,
      playFlip
    }),
    [soundEnabled, setSoundEnabled, toggleSound, playSuccess, playError, playFlip]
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
      playFlip: () => {}
    };
  }
  return context;
}
