'use client';

import React, { useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';

const WebGLStackPrism = dynamic(() => import('../three/WebGLStackPrism'), {
  ssr: false,
});

const TIERS = [
  {
    idx: '01',
    name: 'VLSI',
    bus: '[RTL / 32-Bit]',
    role: 'Gate logic, state machines, timing constraints & ASIC layout.',
  },
  {
    idx: '02',
    name: 'SYSTEMS',
    bus: '[Memory Bus]',
    role: 'OS memory hierarchies, low-level I/O, and concurrent runtimes.',
  },
  {
    idx: '03',
    name: 'DATA',
    bus: '[Vector 1536D]',
    role: 'Hybrid dense/sparse embeddings, knowledge graph topologies.',
  },
  {
    idx: '04',
    name: 'AI',
    bus: '[Quantized LLMs]',
    role: 'Local-first inference, statutory verification, and reasoning loops.',
  },
  {
    idx: '05',
    name: 'PRODUCTS',
    bus: '[Zero-Latency UX]',
    role: 'Mission-critical applications solving real human workflows.',
  },
];

export default function EditorialAbout() {
  const [activeTier, setActiveTier] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLDivElement>(null);
  const titleLine2Ref = useRef<HTMLDivElement>(null);
  const schematicRef = useRef<HTMLDivElement>(null);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Drive the kinetic word parallax straight to the DOM (no per-scroll React renders).
    let raf = 0;
    let lastTop = Number.NaN;
    const updateParallax = () => {
      raf = 0;
      const top = section.getBoundingClientRect().top;
      if (top === lastTop) return;
      lastTop = top;
      const refs = parallaxRefs.current;
      if (refs[0]) refs[0].style.transform = `translate3d(${top * 0.035}px, 0, 0)`;
      if (refs[1]) refs[1].style.transform = `translate3d(${-top * 0.04}px, 0, 0)`;
      if (refs[2]) refs[2].style.transform = `translate3d(${top * 0.03}px, 0, 0)`;
      if (refs[3]) refs[3].style.transform = `translate3d(${-top * 0.045}px, 0, 0)`;
    };
    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateParallax);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    updateParallax();

    const ctx = gsap.context(() => {
      if (titleLine1Ref.current && titleLine2Ref.current) {
        gsap.from([titleLine1Ref.current, titleLine2Ref.current], {
          y: 20,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      }

      if (schematicRef.current) {
        gsap.from(schematicRef.current.children, {
          y: 22,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: schematicRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }, containerRef);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full bg-[#F2F0EA] text-[#0B0B0B] py-24 sm:py-36 px-6 sm:px-10 lg:px-14 border-t border-[#0B0B0B]/10 overflow-hidden"
    >
      {/* 12-Column Strict Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-8 lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold tracking-widest text-[#0B0B0B]">
              02
            </span>
            <span className="w-8 h-[1px] bg-[#0B0B0B]/30" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#52524C]">
              ABOUT
            </span>
          </div>

          <div className="hidden lg:flex flex-col gap-4 pt-8 border-t border-[#0B0B0B]/12 font-mono text-xs text-[#52524C]">
            <span className="text-[#0B0B0B] font-semibold tracking-wider uppercase">
              ENGINEERING ANCHOR
            </span>
            <div className="flex flex-col gap-1.5 text-[11px] leading-relaxed">
              <span className="text-[#0B0B0B]">DISCIPLINE: VLSI &amp; ELECTRONICS</span>
              <span>SPECIALTY: AI SYSTEMS &amp; RAG</span>
              <span>STATUS: FOUNDER &amp; BUILDER</span>
            </div>
          </div>
        </div>

        {/* Right Column (9 cols) */}
        <div className="lg:col-span-9 flex flex-col gap-16 lg:gap-24">
          {/* Main Statement */}
          <div className="flex flex-col gap-8">
            <h2 className="type-section-title uppercase font-semibold text-[#0B0B0B] max-w-5xl leading-[0.96] text-balance">
              <div ref={titleLine1Ref}>FROM DIGITAL LOGIC</div>
              <div ref={titleLine2Ref}>TO INTELLIGENT SYSTEMS.</div>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-6 border-t border-[#0B0B0B]/12">
              <div className="sm:col-span-7">
                <p className="type-body text-[#0B0B0B]/90 font-normal leading-relaxed max-w-[60ch]">
                  I&apos;m an electronics/VLSI engineer building AI systems, products and technical
                  experiences across the boundary between low-level systems and modern AI.
                </p>
              </div>
              <div className="sm:col-span-5 font-mono text-xs text-[#52524C] flex flex-col justify-end">
                <span>{'// DUAL COMPETENCY'}</span>
                <span className="text-[#0B0B0B] font-medium mt-1">
                  Hardware-aware execution meets frontier software models.
                </span>
              </div>
            </div>
          </div>

          {/* Large Stacked Kinetic Words: Alternating Solid vs Stroke Typography */}
          <div className="relative py-10 sm:py-12 border-y border-[#0B0B0B]/15 overflow-hidden select-none">
            <div className="flex flex-col text-[clamp(44px,8.2vw,124px)] font-bold tracking-[-0.035em] uppercase leading-[0.9] text-[#0B0B0B]">
              <div
                ref={(node) => { parallaxRefs.current[0] = node; }}
                className="will-change-transform"
              >
                <span>AI</span>
              </div>
              <div
                ref={(node) => { parallaxRefs.current[1] = node; }}
                className="pl-6 sm:pl-20 lg:pl-28 stroke-text will-change-transform"
              >
                <span>SYSTEMS</span>
              </div>
              <div
                ref={(node) => { parallaxRefs.current[2] = node; }}
                className="pl-12 sm:pl-36 lg:pl-56 will-change-transform"
              >
                <span>PRODUCT</span>
              </div>
              <div
                ref={(node) => { parallaxRefs.current[3] = node; }}
                className="pl-16 sm:pl-48 lg:pl-72 stroke-text will-change-transform flex items-center gap-4 sm:gap-6"
              >
                <span>VLSI</span>
                <span className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-[#0B0B0B]" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Architectural Blueprint Diagram (Interactive Swiss Technical Schematic) */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0B0B0B]/12 font-mono text-xs">
              <span className="font-semibold text-[#0B0B0B] uppercase tracking-wider">
                COMPUTATIONAL ARCHITECTURE SCHEMATIC
              </span>
              <span className="text-[#52524C] uppercase tracking-wider text-[11px]">
                PHYSICAL SILICON → COGNITIVE LAYER
              </span>
            </div>

            {/* Hairline Grid Blueprint Nodes + Synced 3D Exploded Stack */}
            <WebGLStackPrism activeTier={activeTier} onSelectTier={setActiveTier} />

            <div
              ref={schematicRef}
              onMouseLeave={() => setActiveTier(null)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#0B0B0B]/20"
            >
              {TIERS.map((tier, i) => {
                const isActive = activeTier === i;
                const isUpstream = activeTier !== null && i <= activeTier;
                return (
                  <button
                    key={tier.idx}
                    type="button"
                    onMouseEnter={() => setActiveTier(i)}
                    onFocus={() => setActiveTier(i)}
                    onBlur={() => setActiveTier(null)}
                    className={`p-5 text-left border-r border-b border-[#0B0B0B]/20 flex flex-col justify-between min-h-[205px] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B0B0B] text-[#F2F0EA]'
                        : isUpstream
                        ? 'bg-[#C8FF3D]/25 text-[#0B0B0B]'
                        : 'bg-transparent text-[#0B0B0B] hover:bg-[#0B0B0B]/[0.04]'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between w-full font-mono text-xs ${
                        isActive ? 'text-[#C8FF3D]' : 'text-[#52524C]'
                      }`}
                    >
                      <span className={isActive ? 'font-semibold text-[#C8FF3D]' : 'font-semibold text-[#0B0B0B]'}>
                        {tier.idx}
                      </span>
                      <span className="text-[10px]">{tier.bus}</span>
                    </div>

                    <div className="my-4">
                      <h3 className="text-xl font-bold tracking-tight">
                        {tier.name}
                      </h3>
                      <p
                        className={`font-mono text-[11px] mt-2.5 leading-relaxed ${
                          isActive ? 'text-[#F2F0EA]/80' : 'text-[#0B0B0B]/75'
                        }`}
                      >
                        {tier.role}
                      </p>
                    </div>

                    <div
                      className={`pt-3 w-full border-t font-mono text-[10px] flex items-center justify-between ${
                        isActive
                          ? 'border-[#F2F0EA]/15 text-[#C8FF3D]'
                          : 'border-[#0B0B0B]/12 text-[#52524C]'
                      }`}
                    >
                      <span>TIER 0{i + 1}</span>
                      <span>{isActive ? 'ACTIVE ●' : '→ BUS'}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Connecting Signal Telemetry */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#52524C]">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full transition-colors ${activeTier !== null ? 'bg-[#0B0B0B]' : 'bg-[#0B0B0B]/50'}`} />
                <span className="text-[#0B0B0B] font-semibold">
                  {activeTier !== null
                    ? `PATH ACTIVE: ${TIERS.slice(0, activeTier + 1).map((t) => t.name).join(' → ')}`
                    : 'HOVER OR FOCUS ANY TIER TO TRACE SIGNAL PATH'}
                </span>
              </div>
              <span>SILICON → UX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
