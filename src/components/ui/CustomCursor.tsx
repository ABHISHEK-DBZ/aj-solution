'use client';

import React, { useEffect, useState } from 'react';
import { CursorState } from '@/types/portfolio';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<CursorState>({
    text: '',
    variant: 'default',
    visible: false,
  });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!cursorState.visible) {
        setCursorState((prev) => ({ ...prev, visible: true }));
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor]');
      if (target) {
        const variant = target.getAttribute('data-cursor') as CursorState['variant'];
        const customText = target.getAttribute('data-cursor-text') || '';
        let displayText = customText;
        if (!displayText) {
          if (variant === 'explore') displayText = 'EXPLORE';
          else if (variant === 'enter') displayText = 'ENTER';
          else if (variant === 'build') displayText = 'BUILD';
          else if (variant === 'glitch') displayText = 'VERIFY';
        }
        setCursorState({
          text: displayText,
          variant: variant || 'default',
          visible: true,
        });
      } else {
        setCursorState({
          text: '',
          variant: 'default',
          visible: true,
        });
      }
    };

    const handleMouseLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorState.visible]);

  if (isTouchDevice || !cursorState.visible) return null;

  const isExpanded = cursorState.variant !== 'default';

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      {/* Outer reticle / ring */}
      <div
        className={`relative -top-1/2 -left-1/2 rounded-full border transition-all duration-300 flex items-center justify-center ${
          isExpanded
            ? 'w-20 h-20 bg-[#00e5ff]/10 border-[#00e5ff] shadow-[0_0_20px_rgba(0,229,255,0.4)] backdrop-blur-xs'
            : 'w-8 h-8 border-[#00e5ff]/40 bg-transparent'
        } ${cursorState.variant === 'glitch' ? 'border-[#ff3b57] bg-[#ff3b57]/15 shadow-[0_0_25px_rgba(255,59,87,0.5)]' : ''}`}
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Center dot */}
        <div
          className={`rounded-full transition-all duration-200 ${
            isExpanded
              ? 'w-1 h-1 bg-white opacity-40'
              : 'w-1.5 h-1.5 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]'
          }`}
        />

        {/* Dynamic Badge Text */}
        {cursorState.text && (
          <span
            className={`absolute text-[9px] font-mono tracking-widest uppercase font-semibold ${
              cursorState.variant === 'glitch' ? 'text-[#ff3b57]' : 'text-[#00e5ff]'
            }`}
          >
            {cursorState.text}
          </span>
        )}
      </div>
    </div>
  );
}
