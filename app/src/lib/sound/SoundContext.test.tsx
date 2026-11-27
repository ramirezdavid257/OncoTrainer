import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { SoundProvider, useSound } from './SoundContext';

describe('SoundContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <SoundProvider>{children}</SoundProvider>
  );

  it('defaults to sound enabled (true)', () => {
    const { result } = renderHook(() => useSound(), { wrapper });
    expect(result.current.soundEnabled).toBe(true);
  });

  it('toggles sound on and off and persists to localStorage', () => {
    const { result } = renderHook(() => useSound(), { wrapper });

    act(() => {
      result.current.toggleSound();
    });

    expect(result.current.soundEnabled).toBe(false);
    expect(localStorage.getItem('oncotrainer_sound')).toBe('false');

    act(() => {
      result.current.toggleSound();
    });

    expect(result.current.soundEnabled).toBe(true);
    expect(localStorage.getItem('oncotrainer_sound')).toBe('true');
  });

  it('executes playSuccess, playError, playFlip, playTap, playXp and playSessionComplete without crashing', () => {
    const { result } = renderHook(() => useSound(), { wrapper });

    expect(() => {
      act(() => {
        result.current.playSuccess();
        result.current.playError();
        result.current.playFlip();
        result.current.playTap();
        result.current.playXp();
        result.current.playSessionComplete();
      });
    }).not.toThrow();
  });
});
