'use client';

import React, { useState } from 'react';

interface TechItem {
  id: string;
  idx: string;
  name: string;
  layer: 'SILICON & RTL' | 'SYSTEMS RUNTIME' | 'AI & EMBEDDINGS' | 'INTERFACE SYSTEMS';
  spec: string;
}

const STACK_MATRIX: TechItem[] = [
  // Layer 01: Silicon & RTL
  { id: 'vlsi', idx: '01', name: 'VLSI DESIGN', layer: 'SILICON & RTL', spec: 'ASIC layout, floorplanning, clock tree synthesis, and timing closure.' },
  { id: 'verilog', idx: '02', name: 'VERILOG HDL', layer: 'SILICON & RTL', spec: 'RTL description for synthesizable digital hardware logic & state machines.' },
  { id: 'logic', idx: '03', name: 'DIGITAL LOGIC', layer: 'SILICON & RTL', spec: 'Combinational/sequential synthesis, gate minimization, and cycle timing.' },

  // Layer 02: Systems Runtime
  { id: 'python', idx: '04', name: 'PYTHON 3.12+', layer: 'SYSTEMS RUNTIME', spec: 'AsyncIO concurrency, low-overhead computational pipelines & C-extensions.' },
  { id: 'fastapi', idx: '05', name: 'FASTAPI ASGI', layer: 'SYSTEMS RUNTIME', spec: 'Micro-second latency asynchronous endpoints & real-time WebSocket brokers.' },
  { id: 'django', idx: '06', name: 'DJANGO CORE', layer: 'SYSTEMS RUNTIME', spec: 'Robust transactional backends, ORM tuning, and relational integrity.' },

  // Layer 03: AI & Embeddings
  { id: 'llms', idx: '07', name: 'QUANTIZED LLMS', layer: 'AI & EMBEDDINGS', spec: 'GGUF/AWQ model execution, edge quantization, and custom inference kernels.' },
  { id: 'rag', idx: '08', name: 'HYBRID RAG', layer: 'AI & EMBEDDINGS', spec: 'Dense/sparse retrieval fusion with statutory verification cross-referencing.' },
  { id: 'agents', idx: '09', name: 'AUTONOMOUS AGENTS', layer: 'AI & EMBEDDINGS', spec: 'Deterministic tool calling, plan reflection, and multi-agent coordination.' },
  { id: 'qdrant', idx: '10', name: 'QDRANT VECTOR', layer: 'AI & EMBEDDINGS', spec: 'HNSW vector indexing, payload filtering, and high-throughput cosine search.' },

  // Layer 04: Interface Systems
  { id: 'react', idx: '11', name: 'REACT 19', layer: 'INTERFACE SYSTEMS', spec: 'Concurrent rendering, server components, and low-latency interaction loops.' },
  { id: 'nextjs', idx: '12', name: 'NEXT.JS APPS', layer: 'INTERFACE SYSTEMS', spec: 'Hybrid SSR/SSG caching topologies, edge routing, and bundle optimization.' },
];

const LAYERS: ('ALL' | TechItem['layer'])[] = [
  'ALL',
  'SILICON & RTL',
  'SYSTEMS RUNTIME',
  'AI & EMBEDDINGS',
  'INTERFACE SYSTEMS',
];

export default function EditorialStack() {
  const [selectedLayer, setSelectedLayer] = useState<'ALL' | TechItem['layer']>('ALL');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleItems =
    selectedLayer === 'ALL'
      ? STACK_MATRIX
      : STACK_MATRIX.filter((item) => item.layer === selectedLayer);

  return (
    <section
      id="stack"
      className="relative w-full bg-[#0B0B0B] text-[#F2F0EA] py-24 sm:py-36 px-6 sm:px-10 lg:px-14 border-t border-[#22221F]"
    >
      {/* Header */}
      <div className="w-full flex flex-wrap items-center justify-between gap-4 border-b border-[#22221F] pb-8 mb-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold tracking-widest text-[#C8FF3D]">
            06
          </span>
          <span className="w-8 h-[1px] bg-[#22221F]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E]">
            SYSTEM STACK &amp; CAPABILITIES
          </span>
        </div>

        <span className="font-mono text-xs text-[#8E8E8E] uppercase tracking-wider tabular-nums">
          {String(visibleItems.length).padStart(2, '0')} / {STACK_MATRIX.length} VECTORS
        </span>
      </div>

      {/* Interactive Layer Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter stack by engineering layer"
        className="flex flex-wrap gap-2 mb-10"
      >
        {LAYERS.map((layer) => {
          const isSelected = selectedLayer === layer;
          const count =
            layer === 'ALL'
              ? STACK_MATRIX.length
              : STACK_MATRIX.filter((i) => i.layer === layer).length;
          return (
            <button
              key={layer}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedLayer(layer)}
              className={`font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#C8FF3D] text-[#0B0B0B] border-[#C8FF3D] font-semibold'
                  : 'bg-[#121210] text-[#8E8E8E] border-[#252522] hover:text-[#F2F0EA] hover:border-[#8E8E8E]'
              }`}
            >
              {layer} <span className="tabular-nums opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Strict Tabular Capability Matrix */}
      <div
        onMouseLeave={() => setHoveredId(null)}
        className="border-t border-[#22221F] flex flex-col"
      >
        {visibleItems.map((item) => {
          const isHovered = hoveredId === item.id;
          const isDimmed = hoveredId !== null && !isHovered;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              className={`group border-b border-[#22221F] py-6 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-[background-color,opacity] duration-200 ${
                isHovered ? 'bg-[#141412]' : isDimmed ? 'opacity-45' : ''
              }`}
            >
              {/* Index & Layer (3 cols) */}
              <div className="md:col-span-3 flex items-center gap-4 font-mono text-xs text-[#8E8E8E]">
                <span className="text-[#C8FF3D] font-semibold tabular-nums">{item.idx}</span>
                <span className="text-[10px] uppercase tracking-wider border-l border-[#22221F] pl-3">
                  {item.layer}
                </span>
              </div>

              {/* Technology Name (4 cols) */}
              <div className="md:col-span-4">
                <h3
                  className={`text-xl sm:text-2xl font-bold tracking-tight transition-[color,transform] duration-200 ${
                    isHovered ? 'text-[#C8FF3D] translate-x-2' : 'text-[#F2F0EA]'
                  }`}
                >
                  {item.name}
                </h3>
              </div>

              {/* Technical Specification (5 cols) */}
              <div
                className={`md:col-span-5 font-mono text-xs leading-relaxed transition-colors ${
                  isHovered ? 'text-[#F2F0EA]/90' : 'text-[#8E8E8E]'
                }`}
              >
                {item.spec}
              </div>
            </div>
          );
        })}
      </div>

      {/* Matrix Footnote */}
      <div className="mt-12 pt-6 border-t border-[#22221F] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8E8E8E]">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
          <span className="text-[#F2F0EA] font-semibold">ALL TECHNOLOGIES HARDENED IN PRODUCTION</span>
        </div>
        <span>SILICON → INTERFACE</span>
      </div>
    </section>
  );
}
