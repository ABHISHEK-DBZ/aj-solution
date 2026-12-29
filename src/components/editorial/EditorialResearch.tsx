'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Copy, Check, ArrowUpRight } from 'lucide-react';

const WebGLNeuralGraph = dynamic(() => import('../three/WebGLNeuralGraph'), {
  ssr: false,
});

export default function EditorialResearch() {
  const [copiedOrcid, setCopiedOrcid] = useState(false);
  const [activeCluster, setActiveCluster] = useState<number | null>(null);
  const orcid = '0009-0000-7724-1273';

  const handleCopyOrcid = async () => {
    try {
      await navigator.clipboard.writeText(orcid);
      setCopiedOrcid(true);
      setTimeout(() => setCopiedOrcid(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const topics = [
    { title: 'AI SYSTEMS', desc: 'Latency-bounded inference engines and autonomous agents' },
    { title: 'LLMs & RAG', desc: 'Hybrid dense/sparse embeddings with zero-hallucination guarantees' },
    { title: 'LOCAL INFERENCE', desc: 'Quantized on-device model execution preserving data sovereignty' },
    { title: 'VLSI & DIGITAL SYSTEMS', desc: 'Hardware description, RTL state machines, and hardware accelerators' },
  ];

  return (
    <section
      id="research"
      className="relative w-full bg-[#121210] text-[#F2F0EA] py-24 sm:py-32 px-6 sm:px-10 lg:px-14 border-t border-[#252522]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold tracking-widest text-[#C8FF3D]">
              07
            </span>
            <span className="w-8 h-[1px] bg-[#252522]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E]">
              RESEARCH &amp; INQUIRY
            </span>
          </div>

          <div className="pt-8 border-t border-[#252522] font-mono text-xs text-[#8E8E8E] flex flex-col gap-3">
            <span className="text-[#F2F0EA] font-semibold">IDENTIFIER RECORD</span>
            <div className="p-3 bg-[#1A1A18] border border-[#252522] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block text-[10px] text-[#8E8E8E]">ORCID ID</span>
                <a
                  href={`https://orcid.org/${orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C8FF3D] hover:underline inline-flex items-center gap-1 tabular-nums"
                >
                  <span>{orcid}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyOrcid}
                aria-label="Copy ORCID ID"
                className="p-2 border border-[#252522] hover:border-[#C8FF3D] text-[#8E8E8E] hover:text-[#C8FF3D] transition-colors cursor-pointer shrink-0"
              >
                {copiedOrcid ? <Check className="w-3.5 h-3.5 text-[#C8FF3D]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-[#8E8E8E]">
              Investigating the structural synthesis of silicon architecture and stochastic
              intelligence runtimes.
            </p>
          </div>

          {/* Interactive 3D Semantic Vector Graph */}
          <WebGLNeuralGraph activeCluster={activeCluster} />
        </div>

        {/* Right Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          <h2 className="type-section-title uppercase font-semibold text-[#F2F0EA] text-balance">
            CURIOUS
            <br />
            BEYOND
            <br />
            THE PRODUCT.
          </h2>

          <p className="type-body text-[#F2F0EA]/75 max-w-[60ch] leading-relaxed">
            True engineering happens when theoretical rigor meets production craftsmanship. My
            work focuses on removing friction between high-level intelligence algorithms and
            low-level computing substrates.
          </p>

          {/* Research Interest Quadrants */}
          <div
            onMouseLeave={() => setActiveCluster(null)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#252522]"
          >
            {topics.map((t, i) => {
              const isHighlighted = activeCluster === i;
              return (
                <button
                  key={t.title}
                  type="button"
                  onMouseEnter={() => setActiveCluster(i)}
                  onFocus={() => setActiveCluster(i)}
                  onBlur={() => setActiveCluster(null)}
                  className={`group text-left p-6 bg-[#0B0B0B] border transition-colors flex flex-col justify-between min-h-[150px] cursor-pointer ${
                    isHighlighted ? 'border-[#C8FF3D]' : 'border-[#252522] hover:border-[#C8FF3D]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full font-mono text-[11px] text-[#8E8E8E]">
                    <span className={isHighlighted ? 'text-[#C8FF3D] tabular-nums' : 'tabular-nums'}>
                      0{i + 1}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isHighlighted ? 'bg-[#C8FF3D]' : 'bg-[#C8FF3D]/45 group-hover:bg-[#C8FF3D]'
                      }`}
                    />
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-semibold uppercase tracking-tight transition-colors ${
                        isHighlighted ? 'text-[#C8FF3D]' : 'text-[#F2F0EA] group-hover:text-[#C8FF3D]'
                      }`}
                    >
                      {t.title}
                    </h3>
                    <p className="font-mono text-xs text-[#8E8E8E] mt-2 leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
