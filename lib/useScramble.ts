'use client';

import { useState, useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

type Options = {
  delay?: number;
  duration?: number;
  stepMs?: number;
};

export function useScramble(
  text: string,
  options: Options = {}
): string {
  const { delay = 0, duration = 400, stepMs = 40 } = options;
  // Use final text for initial state so server and client render the same (avoids hydration error)
  const [display, setDisplay] = useState(text);
  const [mounted, setMounted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const startTimer = window.setTimeout(() => {
      let step = 0;
      const steps = Math.ceil(duration / stepMs);

      intervalRef.current = setInterval(() => {
        step += 1;
        const progress = step / steps;
        if (progress >= 1) {
          setDisplay(text);
          if (intervalRef.current) clearInterval(intervalRef.current);
          return;
        }
        setDisplay(
          text
            .split('')
            .map((c, i) => {
              if (c === ' ') return ' ';
              const revealThreshold = (i + 1) / text.length;
              if (progress >= revealThreshold) return text[i];
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join('')
        );
      }, stepMs);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [mounted, delay, text, duration, stepMs]);

  return display;
}
