'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { soundEngine } from '@/audio/soundEngine';

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  autoPlay?: boolean;
  delay?: number;
  scrambleSpeed?: number;
  playAudio?: boolean;
}

const CYBER_CHARS = '01#_/-+X=><[]{}*!';

export default function ScrambleText({
  text,
  className = '',
  triggerOnHover = true,
  autoPlay = false,
  delay = 0,
  scrambleSpeed = 35,
  playAudio = false,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const isAnimating = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const scramble = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    if (playAudio) soundEngine.playHoverBlip();

    let iteration = 0;
    const maxIterations = text.length;

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setDisplayText(() =>
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)];
          })
          .join('')
      );

      if (iteration >= maxIterations) {
        if (timerRef.current) clearInterval(timerRef.current);
        setDisplayText(text);
        isAnimating.current = false;
      }

      iteration += 1 / 2;
    }, scrambleSpeed);
  }, [text, scrambleSpeed, playAudio]);

  useEffect(() => {
    if (autoPlay) {
      const timeout = setTimeout(scramble, delay);
      return () => clearTimeout(timeout);
    }
  }, [autoPlay, delay, scramble]);

  useEffect(() => {
    setDisplayText(text);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text]);

  return (
    <span
      className={`inline-block font-mono ${className}`}
      onMouseEnter={() => {
        if (triggerOnHover) scramble();
      }}
    >
      {displayText}
    </span>
  );
}
