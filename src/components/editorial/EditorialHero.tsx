'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import HeroLatticeCanvas from './HeroLatticeCanvas';

const WebGLSiliconCore = dynamic(() => import('../three/WebGLSiliconCore'), {
  ssr: false,
});

interface EditorialHeroProps {
  isPreloaded?: boolean;
  onExploreClick?: () => void;
}

export default function EditorialHero({ isPreloaded = true, onExploreClick }: EditorialHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const metaGridRef = useRef<HTMLDivElement>(null);
  const [istTime, setIstTime] = useState<string>('');

  // Live Mumbai IST clock (client-only to avoid SSR hydration mismatch)
  useEffect(() => {
    const formatIST = () => {
      try {
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '';
      }
    };
    const initId = window.setTimeout(() => setIstTime(formatIST()), 0);
    const id = window.setInterval(() => setIstTime(formatIST()), 1000);
    return () => {
      window.clearTimeout(initId);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!isPreloaded) return;

    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (nameRef.current) {
        tl.from(nameRef.current, { y: -12, duration: 0.7 });
      }
      if (line1Ref.current) {
        tl.from(line1Ref.current, { x: -48, duration: 0.85 }, '-=0.55');
      }
      if (line2Ref.current) {
        tl.from(line2Ref.current, { x: 48, duration: 0.9 }, '-=0.7');
      }
      if (line3Ref.current) {
        tl.from(line3Ref.current, { y: 40, duration: 0.95 }, '-=0.75');
      }
      if (metaGridRef.current) {
        tl.from(metaGridRef.current, { y: 14, duration: 0.7, ease: 'power3.out' }, '-=0.5');
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isPreloaded]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0B0B0B] text-[#F2F0EA] flex flex-col justify-between pt-28 pb-10 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* Interactive Silicon Wafer Lattice Background */}
      <HeroLatticeCanvas />

      {/* Subtle radial edge vignette so text stays ultra-crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(11,11,11,0.72)_100%)]"
      />

      {/* Editorial Top Coordinates & Dossier Stamp */}
      <div className="relative z-10 w-full border-b border-[#22221F] pb-6 flex flex-wrap items-start justify-between gap-4">
        <div ref={nameRef} className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#F2F0EA]">
              ABHISHEK JHA
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
            <span className="font-mono text-[10px] tracking-widest text-[#8E8E8E] uppercase">
              PORTFOLIO // 2026
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-wider text-[#8E8E8E] uppercase tabular-nums">
            MUMBAI, IN // 19.0760° N, 72.8777° E{istTime ? ` — ${istTime} IST` : ''}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-[#8E8E8E]">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#C8FF3D]" aria-hidden="true" />
            <span className="text-[#F2F0EA]">AVAILABLE FOR SELECT WORK</span>
          </div>
          <span className="text-[#252522]">|</span>
          <span>SILICON × COGNITION</span>
        </div>
      </div>

      {/* Main Structural Typography Grid + Live 3D Silicon Die */}
      <div className="relative z-10 my-auto py-10 lg:py-14 w-full max-w-[1680px] mx-auto">
        {/* Interactive Three.js VLSI SoC Flagship Sculpture */}
        <div className="hidden md:block absolute -right-8 lg:right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] lg:w-[510px] lg:h-[490px] xl:w-[590px] xl:h-[560px]">
          <WebGLSiliconCore />
        </div>

        <h1 className="relative z-10 type-hero uppercase font-semibold text-[#F2F0EA] flex flex-col select-none pointer-events-none">
          <div ref={line1Ref} className="overflow-hidden">
            <span>I BUILD</span>
          </div>

          <div ref={line2Ref} className="overflow-hidden lg:ml-[13vw]">
            <span className="text-[#F2F0EA]">INTELLIGENT</span>
          </div>

          <div
            ref={line3Ref}
            className="overflow-hidden lg:ml-[26vw] flex items-center gap-3 sm:gap-6"
          >
            <span>SYSTEMS</span>
            <span
              className="inline-block w-3.5 h-3.5 sm:w-5 sm:h-5 lg:w-6 lg:h-6 rounded-full bg-[#C8FF3D] mt-2 sm:mt-4 shrink-0"
              aria-hidden="true"
            />
          </div>
        </h1>
      </div>

      {/* Strict 12-Column Architectural Footer Bar */}
      <div
        ref={metaGridRef}
        className="relative z-10 w-full border-t border-[#22221F] pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-end font-mono text-xs text-[#8E8E8E]"
      >
        {/* Col 1-4: Core Profile Disciplines */}
        <div className="lg:col-span-4 flex flex-col gap-1.5 uppercase tracking-wider">
          <span className="text-[10px] text-[#8E8E8E]">DISCIPLINES</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#F2F0EA] font-medium">
            <span>AI BUILDER</span>
            <span className="text-[#C8FF3D]">·</span>
            <span>FOUNDER</span>
            <span className="text-[#C8FF3D]">·</span>
            <span>VLSI ENGINEER</span>
          </div>
        </div>

        {/* Col 5-9: Theoretical Axis */}
        <div className="lg:col-span-5 flex flex-col gap-1.5 uppercase tracking-wider">
          <span className="text-[10px] text-[#8E8E8E]">FOCUS</span>
          <p className="text-[#F2F0EA]/85 text-[11px] leading-relaxed normal-case tracking-normal max-w-[52ch]">
            Bridging low-level semiconductor architecture and modern generative intelligence runtimes.
          </p>
        </div>

        {/* Col 10-12: Scroll Trigger */}
        <div className="lg:col-span-3 flex flex-col sm:items-end gap-3 uppercase tracking-wider">
          <button
            type="button"
            onClick={onExploreClick}
            className="group inline-flex items-center gap-3 px-4 py-2.5 border border-[#252522] hover:border-[#C8FF3D] bg-[#121210] text-[11px] text-[#F2F0EA] hover:text-[#C8FF3D] transition-colors cursor-pointer"
          >
            <span>EXPLORE DOSSIER</span>
            <span className="group-hover:translate-y-0.5 transition-transform text-[#C8FF3D]">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
