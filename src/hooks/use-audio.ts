"use client";

import { useCallback, useRef } from "react";

/**
 * Plays a demo tone using Web Audio API when no audio file is available.
 * For production, use actual chord audio files.
 */
export function useAudio() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playTone = useCallback((frequency = 440, duration = 0.3) => {
    if (typeof window === "undefined") return;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }, []);

  const playChord = useCallback(
    (chordEnglish: string) => {
      const frequencies: Record<string, number> = {
        C: 262,
        D: 294,
        E: 330,
        F: 349,
        G: 392,
        A: 440,
        B: 494,
      };
      const freq = frequencies[chordEnglish] ?? 440;
      playTone(freq, 0.5);
    },
    [playTone]
  );

  return { playTone, playChord };
}
