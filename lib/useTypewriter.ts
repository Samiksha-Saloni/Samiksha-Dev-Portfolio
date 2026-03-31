'use client';

import { useState, useEffect } from 'react';

type Options = {
  speed?: number;
  delay?: number;
  loop?: boolean;
  loopDelay?: number;
};

export function useTypewriter(
  text: string,
  options: Options = {}
): { display: string; isComplete: boolean } {
  const { speed = 50, delay = 0, loop = false, loopDelay = 2000 } = options;
  const [index, setIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = window.setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    if (index < text.length) {
      const t = window.setTimeout(() => setIndex((i) => i + 1), speed);
      return () => clearTimeout(t);
    }

    setIsComplete(true);

    if (loop) {
      const resetTimer = window.setTimeout(() => {
        setIndex(0);
        setIsComplete(false);
      }, loopDelay);
      return () => clearTimeout(resetTimer);
    }
  }, [started, index, text.length, speed, loop, loopDelay]);

  return {
    display: text.slice(0, index),
    isComplete
  };
}
