'use client';

import React from 'react';
import { Binary, Zap } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';
import MotionCard from '@/components/ui/MotionCard';
import ScrambleText from '@/components/ui/ScrambleText';
import TextReveal from '@/components/ui/TextReveal';

const LOGIC_GATES = [
  { name: 'AND', desc: 'Conjunctive state convergence', code: 'Y = A & B' },
  { name: 'OR', desc: 'Disjunctive signal propagation', code: 'Y = A | B' },
  { name: 'NOT', desc: 'Phase & polarity inversion', code: 'Y = ~A' },
  { name: 'NAND', desc: 'Universal computational gate', code: 'Y = ~(A & B)' },
  { name: 'MUX', desc: 'Multi-channel state selection', code: 'Y = S ? B : A' },
  { name: 'REGISTER', desc: 'Deterministic latch & temporal memory', code: 'CLK ↑ => Q <= D' },
];

export default function Scene02Logic() {
  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Tag */}
        <div className="glass-pill text-[#00f0ff] mb-6">
          <Binary className="w-3.5 h-3.5 text-[#00f0ff]" />
          <span>PHASE 01 // FOUNDATIONAL SILICON</span>
        </div>

        {/* Narrative Headings */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none mb-6">
            <span className="gradient-silver">EVERYTHING STARTS</span> <br />
            <span className="gradient-cyber text-glow-cyan">WITH LOGIC.</span>
          </h2>
          <div className="font-mono text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            <TextReveal delay={0.2}>
              &ldquo;Before intelligence, there is structure. Before algorithms, deterministic circuits.&rdquo;
            </TextReveal>
          </div>
        </div>

        {/* Architectural Gate Grid with Motion Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {LOGIC_GATES.map((gate, i) => (
            <MotionCard
              key={gate.name}
              enableTilt={true}
              enableSpotlight={true}
              spotlightColor="rgba(0, 240, 255, 0.18)"
              className="p-5 cursor-pointer flex flex-col justify-between"
              onMouseEnter={() => soundEngine.playLogicPulse(380 + i * 50)}
              data-cursor="explore"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xl font-bold text-white group-hover:text-[#00f0ff] transition-colors">
                    <ScrambleText text={gate.name} triggerOnHover={true} />
                  </span>
                  <span className="text-[10px] font-mono text-slate-400/60">0{i + 1}</span>
                </div>
                <div className="font-mono text-[11px] text-[#10b981] font-semibold mb-2">
                  <ScrambleText text={gate.code} triggerOnHover={true} />
                </div>
                <p className="text-[11px] text-slate-300 leading-snug font-mono">
                  {gate.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-[10px] font-mono text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]/50 group-hover:bg-[#00f0ff] transition-colors" />
                <span>STATE LATCHED</span>
              </div>
            </MotionCard>
          ))}
        </div>

        {/* Transition footnote */}
        <div className="mt-16 flex items-center justify-between font-mono text-xs text-slate-400 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>TRANSFORMATION DETECTED: TRACES DETACHING INTO 3D SPACE</span>
          </div>
          <span className="hidden sm:inline text-slate-400/60">CIRCUIT =&gt; GRAPH</span>
        </div>
      </div>
    </section>
  );
}
