'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface SignalItem {
  id: string;
  idx: string;
  org: string;
  title: string;
  year: string;
  field: string;
  highlight: string;
}

const SIGNALS: SignalItem[] = [
  {
    id: 's1',
    idx: '01',
    org: 'GOOGLE',
    title: 'STUDENT AMBASSADOR',
    year: '2026',
    field: 'DEVELOPER ADVOCACY & CLOUD',
    highlight: 'Selected to champion developer programs, machine learning workshops, and campus ecosystem initiatives.',
  },
  {
    id: 's2',
    idx: '02',
    org: 'ADOBE',
    title: 'INDIA HACKATHON FINALIST',
    year: '2024',
    field: 'CREATIVE AI SYSTEMS',
    highlight: 'Engineered high-throughput automated document parsing and creative pipeline acceleration tooling.',
  },
  {
    id: 's3',
    idx: '03',
    org: 'KAGGLE',
    title: 'AI AGENTS INTENSIVE',
    year: '2025',
    field: 'REASONING & MULTI-AGENT',
    highlight: 'Advanced validation benchmarks, deterministic tool calling protocols, and multi-agent coordination topologies.',
  },
  {
    id: 's4',
    idx: '04',
    org: 'ORACLE',
    title: 'CLOUD INFRASTRUCTURE CERTIFIED',
    year: '2024',
    field: 'ENTERPRISE ARCHITECTURE',
    highlight: 'Architecting resilient cloud native virtual cloud networks, compute topologies, and security postures.',
  },
  {
    id: 's5',
    idx: '05',
    org: 'MCKINSEY & COMPANY',
    title: 'FORWARD PROGRAM ALUMNI',
    year: '2023',
    field: 'EXECUTIVE STRATEGY',
    highlight: 'Structured problem solving, business model stress-testing, and leadership in high-velocity teams.',
  },
  {
    id: 's6',
    idx: '06',
    org: 'JPMORGAN CHASE',
    title: 'SOFTWARE ENGINEERING VIRTUAL',
    year: '2023',
    field: 'FINANCIAL DATA SYSTEMS',
    highlight: 'Real-time trader interface feeds, streaming market data visualization, and latency profiling.',
  },
];

export default function EditorialSignals() {
  const [expandedId, setExpandedId] = useState<string | null>(SIGNALS[0].id);

  return (
    <section
      id="signals"
      className="relative w-full bg-[#0B0B0B] text-[#F2F0EA] py-24 sm:py-36 px-6 sm:px-10 lg:px-14 border-t border-[#22221F] overflow-hidden"
    >
      {/* Header */}
      <div className="w-full flex items-center justify-between border-b border-[#22221F] pb-8 mb-14 relative z-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold tracking-widest text-[#C8FF3D]">
            05
          </span>
          <span className="w-8 h-[1px] bg-[#22221F]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E]">
            SIGNALS &amp; HONORS
          </span>
        </div>

        <span className="font-mono text-xs text-[#8E8E8E] uppercase tracking-wider hidden sm:inline-block">
          CLICK ANY ROW TO EXPAND
        </span>
      </div>

      {/* Strict Tabular Recognition Archive */}
      <div className="border-t border-[#22221F] flex flex-col relative z-10">
        {SIGNALS.map((sig) => {
          const isOpen = expandedId === sig.id;
          return (
            <div
              key={sig.id}
              className={`border-b border-[#22221F] transition-colors duration-200 ${
                isOpen ? 'bg-[#141412]' : 'hover:bg-[#121210]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : sig.id)}
                className="w-full text-left py-7 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline cursor-pointer"
              >
                {/* Index & Org (3 cols) */}
                <div className="md:col-span-3 flex items-baseline gap-4 font-mono text-xs text-[#8E8E8E]">
                  <span className="text-[#C8FF3D] font-semibold tabular-nums">{sig.idx}</span>
                  <span className="text-[#F2F0EA] uppercase font-semibold tracking-wider">
                    {sig.org}
                  </span>
                </div>

                {/* Title (6 cols) */}
                <div className="md:col-span-6 flex items-center justify-between gap-4">
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                      isOpen ? 'text-[#C8FF3D]' : 'text-[#F2F0EA]'
                    }`}
                  >
                    {sig.title}
                  </h3>
                </div>

                {/* Domain, Year & Toggle (3 cols) */}
                <div className="md:col-span-3 flex items-center justify-between gap-4 font-mono text-xs text-[#8E8E8E]">
                  <span className="hidden lg:inline-block text-[10px] uppercase tracking-wider truncate">
                    {sig.field}
                  </span>
                  <div className="flex items-center gap-4 ml-auto">
                    <span className="text-[#F2F0EA] font-semibold tabular-nums">{sig.year}</span>
                    <span className={isOpen ? 'text-[#C8FF3D]' : 'text-[#8E8E8E]'}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </div>
              </button>

              {/* Smooth Accordion Detail */}
              <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                <div className="accordion-inner">
                  <div className="px-2 sm:px-4 pb-7 md:grid md:grid-cols-12 md:gap-4">
                    <div className="md:col-start-4 md:col-span-8">
                      <p className="font-mono text-xs text-[#F2F0EA]/80 leading-relaxed pl-4 border-l border-[#C8FF3D]">
                        {sig.highlight}
                      </p>
                      <span className="inline-block lg:hidden font-mono text-[10px] text-[#8E8E8E] uppercase tracking-wider mt-3 pl-4">
                        {sig.field}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Archive Footnote */}
      <div className="mt-12 pt-6 border-t border-[#22221F] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8E8E8E]">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
          <span className="text-[#F2F0EA] font-semibold">ALL CREDENTIALS VERIFIED</span>
        </div>
        <span>06 RECORDS</span>
      </div>
    </section>
  );
}
