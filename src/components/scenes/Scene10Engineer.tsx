'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, ArrowRight, Zap, Code2, Layers } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';
import MotionCard from '@/components/ui/MotionCard';
import ScrambleText from '@/components/ui/ScrambleText';

const HARDWARE_PILLARS = [
  'VLSI ARCHITECTURE',
  'VERILOG HDL',
  'DIGITAL LOGIC CIRCUITS',
  'MICROPROCESSORS',
  'SYSTEM DESIGN',
];

const SOFTWARE_PILLARS = [
  'PYTHON & TYPESCRIPT',
  'LLM ORCHESTRATION',
  'HYBRID RAG RETRIEVAL',
  'AUTONOMOUS AGENTS',
  'FASTAPI RUNTIMES',
  'QDRANT VECTOR DB',
];

export default function Scene10Engineer() {
  const [activeTab, setActiveTab] = useState<'hardware' | 'software'>('hardware');

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev === 'hardware' ? 'software' : 'hardware'));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-14">
          <div className="glass-pill text-[#00f0ff] mb-4">
            <Cpu className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>SIGNATURE ARCHITECTURE // THE CORE GENESIS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none mb-6">
            <span className="gradient-silver">FROM DIGITAL LOGIC</span> <br />
            <span className="gradient-cyber text-glow-cyan">TO INTELLIGENT SYSTEMS.</span>
          </h2>

          <p className="font-mono text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            Understanding transistors, clock cycles, and logic gates before writing code.
            This hardware foundation allows building AI systems that are mechanically sound,
            latency-optimized, and free of superficial abstraction.
          </p>
        </div>

        {/* The Signature Transformation Timeline */}
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3 font-mono text-xs">
              <button
                onClick={() => {
                  setActiveTab('hardware');
                  soundEngine.playLogicPulse(400);
                }}
                data-cursor="explore"
                className={`px-4 py-2 rounded-lg border transition-all ${
                  activeTab === 'hardware'
                    ? 'border-[#00e5ff] bg-[#00e5ff]/20 text-[#00e5ff] font-bold'
                    : 'border-white/10 text-white/40 hover:text-white'
                }`}
              >
                01 // HARDWARE SILICON
              </button>
              <button
                onClick={() => {
                  setActiveTab('software');
                  soundEngine.playLogicPulse(600);
                }}
                data-cursor="explore"
                className={`px-4 py-2 rounded-lg border transition-all ${
                  activeTab === 'software'
                    ? 'border-[#00f5a0] bg-[#00f5a0]/20 text-[#00f5a0] font-bold'
                    : 'border-white/10 text-white/40 hover:text-white'
                }`}
              >
                02 // INTELLIGENT RUNTIMES
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-white/30">
              <Zap className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>DYNAMIC MORPHING IN PROGRESS</span>
            </div>
          </div>

          {/* Morphing Cards Display */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {(activeTab === 'hardware' ? HARDWARE_PILLARS : SOFTWARE_PILLARS).map((pillar, i) => (
              <MotionCard
                key={pillar}
                enableTilt={true}
                enableSpotlight={true}
                spotlightColor={activeTab === 'hardware' ? 'rgba(0, 240, 255, 0.22)' : 'rgba(16, 185, 129, 0.22)'}
                onMouseEnter={() => soundEngine.playHoverBlip()}
                data-cursor="explore"
                className={`p-4 font-mono text-xs flex flex-col justify-between h-28 cursor-pointer ${
                  activeTab === 'hardware'
                    ? 'border-[#00f0ff]/30 text-white'
                    : 'border-[#10b981]/30 text-white'
                }`}
              >
                <div className="text-[10px] text-slate-400">NODE 0{i + 1}</div>
                <div className="font-bold tracking-wide">
                  <ScrambleText text={pillar} triggerOnHover={true} />
                </div>
                <div className="h-0.5 w-6 bg-white/20" />
              </MotionCard>
            ))}
          </div>

          {/* Core Synthesis Statement */}
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white/80">
            <div>
              <span className="text-[#00e5ff] font-bold">RESULTING STACK: </span>
              <span>VLSI Principles &rarr; Low-Level Determinism &rarr; High-Throughput Production AI</span>
            </div>
            <span className="text-[#00f5a0] font-semibold text-[11px]">VERIFIED CAPABILITY</span>
          </div>
        </div>
      </div>
    </section>
  );
}
