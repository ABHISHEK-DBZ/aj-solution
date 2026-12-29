'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function EditorialCursor() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailingRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: -100, y: -100 });
  const trailingPosRef = useRef({ x: -100, y: -100 });
  const cursorTextRef = useRef<string | null>(null);
  const hoveringRef = useRef(false);

  useEffect(() => {
    // Check touch device or reduced motion
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const show = () => {
      if (containerRef.current) containerRef.current.style.opacity = '1';
    };
    const hide = () => {
      if (containerRef.current) containerRef.current.style.opacity = '0';
    };

    const handleMouseMove = (e: MouseEvent) => {
      positionRef.current.x = e.clientX;
      positionRef.current.y = e.clientY;
      show();

      const target = e.target as HTMLElement | null;
      if (!target) return;

      let nextText: string | null = null;
      let nextHovering = false;

      if (target.closest('[data-cursor="project"]')) {
        nextText = 'VIEW PROJECT →';
        nextHovering = true;
      } else if (target.closest('[data-cursor="copy"]')) {
        nextText = 'COPY →';
        nextHovering = true;
      } else if (target.closest('a, button, [role="button"], input, textarea')) {
        nextHovering = true;
      }

      // Only touch React state when the hover context actually changes.
      if (nextText !== cursorTextRef.current) {
        cursorTextRef.current = nextText;
        setCursorText(nextText);
      }
      if (nextHovering !== hoveringRef.current) {
        hoveringRef.current = nextHovering;
        setIsHoveringClickable(nextHovering);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);

    // Single persistent animation loop writing transforms straight to the DOM.
    let animationId: number;
    const render = () => {
      const pos = positionRef.current;
      const trail = trailingPosRef.current;
      trail.x += (pos.x - trail.x) * 0.2;
      trail.y += (pos.y - trail.y) * 0.2;

      if (dotRef.current) {
        const scale = cursorTextRef.current ? 0 : hoveringRef.current ? 1.5 : 1;
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`;
      }
      if (trailingRef.current) {
        trailingRef.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      }

      animationId = requestAnimationFrame(render);
    };
    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none fixed inset-0 z-[95] overflow-hidden opacity-0 hidden [@media(pointer:fine)]:block motion-reduce:hidden ${
        cursorText ? '' : 'mix-blend-difference'
      }`}
    >
      {/* Center dot */}
      <div
        ref={dotRef}
        className="fixed -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-[#C8FF3D] transition-transform duration-75 will-change-transform"
      />

      {/* Trailing circle / badge */}
      <div
        ref={trailingRef}
        className={`fixed -top-5 -left-5 transition-all duration-200 ease-out flex items-center justify-center will-change-transform ${
          cursorText
            ? 'w-32 h-10 -top-5 -left-16 rounded-full bg-[#C8FF3D] text-[#0B0B0B] px-3 font-mono text-[10px] font-bold tracking-widest'
            : isHoveringClickable
            ? 'w-10 h-10 rounded-full border border-[#C8FF3D] opacity-60 scale-125'
            : 'w-10 h-10 rounded-full border border-white/20 opacity-40'
        }`}
      >
        {cursorText && <span>{cursorText}</span>}
      </div>
    </div>
  );
}
