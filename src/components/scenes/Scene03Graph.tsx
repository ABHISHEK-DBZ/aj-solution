'use client';

import React, { useState } from 'react';
import { Network, Database, Layers, ArrowRight } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

const GRAPH_FACETS = [
  {
    title: 'RAG ARCHITECTURE',
    desc: 'Hybrid dense vector embeddings fused with symbolic graph traversals for deterministic recall.',
    metric: '1,024-DIM',
  },
  {
    title: 'SEMANTIC RETRIEVAL',
    desc: 'Sub-millisecond cosine & cross-encoder re-ranking eliminating hallucinated entity jumps.',
    metric: '< 12ms P99',
  },
  {
    title: 'RELATIONAL EDGES',
    desc: 'Explicit ontological links preserving parent-child jurisprudence, schema types, and domain rules.',
    metric: '100% AUDITABLE',
  },
  {
    title: 'DYNAMIC CONTEXT',
    desc: 'Compressing massive heterogeneous corpus graphs into high-signal prompt token budgets.',
    metric: 'ADAPTIVE PRUNING',
  },
];

export default function Scene03Graph() {
  const [activeFacet, setActiveFacet] = useState(0);

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Badge */}
        <div className="flex items-center gap-3 font-mono text-xs text-[#00f5a0] tracking-widest uppercase mb-4">
          <Network className="w-4 h-4" />
          <span>PHASE 02 // LIVING TOPOLOGY</span>
        </div>

        {/* Narrative Title */}
        <div className="mb-14">
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white uppercase leading-none mb-6">
            Structure becomes <br />
            <span className="text-[#00e5ff]">knowledge.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-white/70 font-mono text-lg sm:text-xl">
            <span className="text-[#00f5a0]">&ldquo;Knowledge becomes context.&rdquo;</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-sm text-white/40 uppercase tracking-widest">
              Semantic Graph Field Active
            </span>
          </div>
        </div>

        {/* Interactive Facets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {GRAPH_FACETS.map((facet, idx) => (
            <div
              key={facet.title}
              onMouseEnter={() => {
                setActiveFacet(idx);
                soundEngine.playHoverBlip();
              }}
              data-cursor="explore"
              className={`p-6 rounded-lg border transition-all duration-300 backdrop-blur-md cursor-pointer ${
                activeFacet === idx
                  ? 'border-[#00e5ff] bg-[#00e5ff]/10 shadow-[0_0_30px_rgba(0,229,255,0.15)] translate-y--1'
                  : 'border-white/10 bg-black/40 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-white/40 mb-3">
                <span>FACET 0{idx + 1}</span>
                <span className="text-[#00f5a0] font-bold">{facet.metric}</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2 tracking-wide font-mono">
                {facet.title}
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {facet.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Technical Status Banner */}
        <div className="p-4 rounded-lg border border-white/10 bg-white/5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
            <span>KNOWLEDGE GRAPH PERSISTENCE: 650 NODES / 140 DYNAMIC TENSOR EDGES</span>
          </div>
          <div className="flex items-center gap-2 text-white/40 text-[11px]">
            <span>MOUSE INTERACTION: ACTIVE REPULSION VECTOR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
