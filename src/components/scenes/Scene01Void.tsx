'use client';

import React from 'react';
import { soundEngine } from '@/audio/soundEngine';
import ScrambleText from '@/components/ui/ScrambleText';

export default function Scene01Void() {
  return (
    <section className="min-h-screen relative flex flex-col justify-center items-center px-6 text-center select-none">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Signal line pulse indicator */}
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent animate-pulse mb-8" />

        {/* Telemetry pill */}
        <div className="glass-pill text-[#00f0ff] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
          <span>
            <ScrambleText text="SYSTEM INITIALIZING // ARCHITECT SPECIFICATION" autoPlay={true} delay={300} />
          </span>
        </div>

        {/* Monolithic identity title */}
        <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10.5rem] font-black tracking-tighter uppercase mb-3 leading-none cursor-default">
          <span className="gradient-silver drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-shimmer">
            <ScrambleText text="NODE 001" triggerOnHover={true} />
          </span>
        </h1>

        <div className="font-mono text-xl sm:text-2xl md:text-3xl tracking-[0.25em] font-medium mb-2 cursor-pointer">
          <span className="gradient-cyber text-glow-cyan">
            <ScrambleText text="ABHISHEK JHA" triggerOnHover={true} playAudio={true} />
          </span>
        </div>

        <div className="font-mono text-xs sm:text-sm text-slate-400 tracking-widest uppercase mb-8">
          AI SYSTEMS ARCHITECT &bull; RESEARCHER &bull; FOUNDER
        </div>

        <p className="max-w-md font-mono text-xs sm:text-sm text-slate-400/80 tracking-widest uppercase leading-relaxed">
          An electrical impulse entering the computational continuum. Scroll to initialize sequence.
        </p>

        {/* Downward signal indicator */}
        <div className="mt-14 flex flex-col items-center gap-2 text-slate-400/60 font-mono text-[11px] tracking-widest">
          <span>SCROLL TO ENTER CONTINUUM</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#00f0ff] via-[#38bdf8] to-transparent animate-bounce" />
        </div>
      </div>
    </section>
  );
}
