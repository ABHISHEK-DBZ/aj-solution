'use client';

import React, { useState } from 'react';
import { FileText, Cpu, Search, BrainCircuit, CheckCircle2, Play, ChevronRight } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

const PIPELINE_STAGES = [
  {
    step: '01',
    name: 'DOCUMENT',
    desc: 'Heterogeneous ingestion of unstructured text, legal judgments, schemas, and OCR raw streams.',
    icon: FileText,
  },
  {
    step: '02',
    name: 'UNDERSTAND',
    desc: 'Syntax extraction, entity recognition, ontological tagging, and chunk hierarchy mapping.',
    icon: Cpu,
  },
  {
    step: '03',
    name: 'RETRIEVE',
    desc: 'Dense vector similarity matched with sparse BM25 and graph traversal algorithms.',
    icon: Search,
  },
  {
    step: '04',
    name: 'REASON',
    desc: 'Multi-step agentic chain-of-thought evaluating cross-references and systemic constraints.',
    icon: BrainCircuit,
  },
  {
    step: '05',
    name: 'VERIFY',
    desc: 'Strict citation validation, hallucination checking, and air-gap consistency filter.',
    icon: CheckCircle2,
  },
  {
    step: '06',
    name: 'ACT',
    desc: 'Deterministic execution: API invocation, ledger settlement, legal brief drafting, or alert dispatch.',
    icon: Play,
  },
];

export default function Scene05Pipeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 font-mono text-xs text-[#00e5ff] tracking-widest uppercase mb-4">
            <BrainCircuit className="w-4 h-4" />
            <span>AI ARCHITECTURE // END-TO-END SYSTEM PIPELINE</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase leading-none mb-4">
            The Execution <br />
            <span className="text-[#00f5a0]">Pipeline.</span>
          </h2>
          <p className="font-mono text-sm sm:text-base text-white/60 max-w-xl">
            A production AI system is an orchestrated engineering assembly line.
            Every stage is observable, measurable, and verified.
          </p>
        </div>

        {/* Interactive Pipeline Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 mb-10">
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = activeStep === idx;
            return (
              <div
                key={stage.name}
                onClick={() => {
                  setActiveStep(idx);
                  soundEngine.playLogicPulse(520 + idx * 60);
                }}
                onMouseEnter={() => soundEngine.playHoverBlip()}
                data-cursor="explore"
                className={`p-5 rounded-lg border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#00e5ff] bg-[#00e5ff]/10 shadow-[0_0_25px_rgba(0,229,255,0.2)] -translate-y-1'
                    : 'border-white/10 bg-black/40 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-white/40 mb-3">
                    <span>STEP {stage.step}</span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#00e5ff]' : 'text-white/40'}`} />
                  </div>
                  <h3 className="font-mono text-base font-bold text-white mb-2">
                    {stage.name}
                  </h3>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                  <span className={isSelected ? 'text-[#00f5a0]' : 'text-white/30'}>
                    {isSelected ? 'ACTIVE FLOW' : 'PASS THROUGH'}
                  </span>
                  <ChevronRight className="w-3 h-3 text-white/30" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Deep-Dive */}
        <div className="p-6 rounded-xl border border-white/10 bg-black/60 backdrop-blur-md font-mono text-xs text-white/80">
          <div className="flex items-center gap-3 mb-3 text-[#00e5ff] text-sm font-bold uppercase">
            <span>SELECTED STAGE INSPECTION:</span>
            <span>{PIPELINE_STAGES[activeStep].name}</span>
          </div>
          <p className="text-white/60 leading-relaxed text-xs">
            {PIPELINE_STAGES[activeStep].desc} In Abhishek&apos;s architectures, every transformation is
            stateless and backed by strict schema contracts to ensure zero hallucination drift.
          </p>
        </div>
      </div>
    </section>
  );
}
