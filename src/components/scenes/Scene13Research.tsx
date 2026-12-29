'use client';

import React from 'react';
import { Microscope, ExternalLink, Atom, Bookmark, BookOpen } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

const RESEARCH_INTERESTS = [
  'LARGE LANGUAGE MODELS (LLMs)',
  'RETRIEVAL-AUGMENTED GENERATION (RAG)',
  'AUTONOMOUS AI AGENTS',
  'LOCAL ON-DEVICE INFERENCE',
  'COMPLEX AI SYSTEMS ARCHITECTURE',
  'DIGITAL LOGIC & VLSI HARDWARE',
];

export default function Scene13Research() {
  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 font-mono text-xs text-[#00e5ff] tracking-widest uppercase mb-4">
            <Microscope className="w-4 h-4" />
            <span>LABORATORY // ACADEMIC REGISTRY &amp; RESEARCH DOMAINS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white uppercase leading-none mb-6">
            RESEARCH &amp; <br />
            <span className="text-[#00f5a0]">FOUNDATIONS.</span>
          </h2>

          <p className="font-mono text-base sm:text-xl text-white/60 max-w-2xl leading-relaxed">
            Investigating the mathematical and physical bounds of inference latency,
            grounded semantic retrieval, and low-power computational systems.
          </p>
        </div>

        {/* ORCID Verified Registry Box */}
        <div className="p-8 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#a6ce39]/10 border border-[#a6ce39]/40 flex items-center justify-center shrink-0">
              <span className="font-bold text-[#a6ce39] text-xl font-mono">iD</span>
            </div>
            <div>
              <div className="text-white/40 font-mono text-[10px] uppercase tracking-wider mb-1">
                OPEN RESEARCHER AND CONTRIBUTOR ID
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white tracking-widest">
                0009-0000-7724-1273
              </div>
              <div className="text-xs text-white/50 font-mono mt-1">
                Verified Global Academic &amp; Research Identifier
              </div>
            </div>
          </div>

          <a
            href="https://orcid.org/0009-0000-7724-1273"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playLogicPulse(680)}
            data-cursor="enter"
            data-cursor-text="ORCID"
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#a6ce39]/40 bg-[#a6ce39]/10 hover:bg-[#a6ce39]/20 text-white font-mono text-xs font-semibold tracking-wider transition-all"
          >
            <span>VIEW ORCID RECORD</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#a6ce39]" />
          </a>
        </div>

        {/* Research Domains Grid */}
        <div>
          <div className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">
            ACTIVE RESEARCH DOMAINS &amp; INVESTIGATIONS:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESEARCH_INTERESTS.map((interest, i) => (
              <div
                key={interest}
                onMouseEnter={() => soundEngine.playHoverBlip()}
                data-cursor="explore"
                className="p-5 rounded-xl border border-white/10 bg-black/40 hover:border-[#00e5ff]/50 hover:bg-[#00e5ff]/5 transition-all duration-300 font-mono flex items-center gap-3 text-xs"
              >
                <span className="text-[#00e5ff] font-bold">0{i + 1}</span>
                <span className="text-white/90 font-medium">{interest}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
