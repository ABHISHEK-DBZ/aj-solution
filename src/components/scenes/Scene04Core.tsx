'use client';

import React from 'react';
import { Eye, ShieldCheck, Cpu, Activity } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

export default function Scene04Core() {
  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Monolithic Hero Statement */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/5 font-mono text-[11px] text-[#00e5ff] tracking-widest uppercase mb-6">
            <Activity className="w-3.5 h-3.5 animate-spin" />
            HERO ANCHOR // COMPUTATIONAL LATTICE
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white uppercase leading-none mb-6">
            Intelligence <br />
            <span className="text-white/30 line-through decoration-[#ff3b57] decoration-4">
              is not magic.
            </span>{' '}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00e5ff] via-[#00f5a0] to-white">
              It is engineered.
            </span>
          </h2>

          <p className="font-mono text-base sm:text-xl text-white/70 max-w-2xl leading-relaxed">
            Eliminating black-box mysticism through deterministic pipeline control,
            grounded semantic boundaries, and mathematical rigor.
          </p>
        </div>

        {/* Structural Matrix Specs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
          <div className="p-6 rounded-lg border border-white/10 bg-black/50 backdrop-blur-md">
            <div className="text-white/40 mb-2">LAYER 01 // GEOMETRY</div>
            <div className="text-white font-bold text-lg mb-2 text-[#00e5ff]">
              MULTI-DIMENSIONAL TENSORS
            </div>
            <p className="text-white/60 text-[11px] leading-relaxed">
              High-dimensional latent embeddings anchored to real-world symbolic graphs.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-white/10 bg-black/50 backdrop-blur-md">
            <div className="text-white/40 mb-2">LAYER 02 // DYNAMICS</div>
            <div className="text-white font-bold text-lg mb-2 text-[#00f5a0]">
              ATTENTION-DRIVEN TOPOLOGY
            </div>
            <p className="text-white/60 text-[11px] leading-relaxed">
              Directional flow vectors calculating relevance weights across structured data planes.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-white/10 bg-black/50 backdrop-blur-md">
            <div className="text-white/40 mb-2">LAYER 03 // GOVERNANCE</div>
            <div className="text-white font-bold text-lg mb-2 text-white">
              VERIFICATION BARRIER
            </div>
            <p className="text-white/60 text-[11px] leading-relaxed">
              Strict deterministic validation rules rejecting hallucinated outputs before generation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
