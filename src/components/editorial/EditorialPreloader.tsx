'use client';

import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

interface EditorialPreloaderProps {
  onComplete: () => void;
}

export default function EditorialPreloader({ onComplete }: EditorialPreloaderProps) {
  const [percent, setPercent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const curtainTopRef = useRef<HTMLDivElement>(null);
  const curtainBottomRef = useRef<HTMLDivElement>(null);
  const seamBarRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if preloader has already run in session or reduced motion is preferred
    if (
      sessionStorage.getItem('aj-preloader-complete') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem('aj-preloader-complete', 'true');
        } catch {
          // Ignore storage quota / privacy mode errors
        }
        onComplete();
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 0.36,
      ease: 'power2.out',
      onUpdate: () => {
        const next = Math.floor(counter.val);
        setPercent(next);
        if (seamBarRef.current) {
          seamBarRef.current.style.transform = `scaleX(${counter.val / 100})`;
        }
      },
    })
      .to(contentRef.current, {
        opacity: 0,
        y: -12,
        duration: 0.14,
        ease: 'power3.out',
      })
      .to(
        seamBarRef.current,
        {
          opacity: 0,
          duration: 0.12,
        },
        '<'
      )
      .to(
        curtainTopRef.current,
        {
          yPercent: -100,
          duration: 0.42,
          ease: 'power4.inOut',
        },
        '-=0.04'
      )
      .to(
        curtainBottomRef.current,
        {
          yPercent: 100,
          duration: 0.42,
          ease: 'power4.inOut',
        },
        '<'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[80] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top Split Curtain */}
      <div
        ref={curtainTopRef}
        className="absolute top-0 left-0 w-full h-1/2 bg-[#0B0B0B] border-b border-[#22221F]"
      />

      {/* Bottom Split Curtain */}
      <div
        ref={curtainBottomRef}
        className="absolute bottom-0 left-0 w-full h-1/2 bg-[#0B0B0B] border-t border-[#22221F]"
      />

      {/* Crisp Seam Progress Bar */}
      <div
        ref={seamBarRef}
        className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 bg-[#C8FF3D] origin-left z-20 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Preloader Content */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-14 z-10 font-mono text-xs text-[#8E8E8E]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#22221F] pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[#F2F0EA] font-semibold text-sm tracking-wider whitespace-nowrap">
              ABHISHEK JHA
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#C8FF3D] shrink-0" />
            <span className="hidden sm:inline-block text-[10px] text-[#8E8E8E] uppercase whitespace-nowrap">
              INITIALIZING DOSSIER
            </span>
          </div>
          <span className="text-[#C8FF3D] font-semibold text-[11px] tabular-nums whitespace-nowrap">
            19.0760° N, 72.8777° E
          </span>
        </div>

        {/* Monospace Numeric Readout */}
        <div className="my-auto flex flex-col items-center sm:items-start">
          <span className="text-[10px] uppercase tracking-widest text-[#8E8E8E] mb-2">
            DOSSIER BOOT //
          </span>
          <div className="text-[clamp(64px,14vw,184px)] font-bold tracking-tight text-[#F2F0EA] leading-none tabular-nums">
            {String(percent).padStart(3, '0')}
            <span className="text-2xl sm:text-4xl text-[#C8FF3D] font-normal ml-1">%</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#22221F] pt-4 text-[10px]">
          <span className="truncate">AI × SYSTEMS × PRODUCT</span>
          <span className="text-[#F2F0EA] whitespace-nowrap">MUMBAI, IN // 2026</span>
        </div>
      </div>
    </div>
  );
}
