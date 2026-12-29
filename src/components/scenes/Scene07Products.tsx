'use client';

import React from 'react';
import { Layers, ArrowRight, ShieldCheck, Smartphone, Sprout } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

interface Scene07ProductsProps {
  onSelectProduct?: (targetScene: number) => void;
}

const PRODUCTS = [
  {
    id: 'lexacore',
    name: 'LEXACORE',
    category: 'LEGAL INTELLIGENCE',
    sceneIndex: 5,
    tagline: 'Precision Legal AI with localized privacy and hallucination barriers.',
    tech: ['Hybrid RAG', 'Private LLMs', 'Citation Verifier', 'Qdrant'],
    icon: ShieldCheck,
    accent: '#00e5ff',
  },
  {
    id: 'khatacopilot',
    name: 'KHATACOPILOT',
    category: 'VOICE FINTECH',
    sceneIndex: 7,
    tagline: 'Voice-first offline bookkeeping for Kirana stores and micro-merchants.',
    tech: ['Voice STT', 'Indic NLP', 'Local SQLite', 'Offline Edge AI'],
    icon: Smartphone,
    accent: '#00f5a0',
  },
  {
    id: 'krishi',
    name: 'SMART KRISHI SAHAYAK',
    category: 'AGRI-TECH SYSTEMS',
    sceneIndex: 8,
    tagline: 'Multispectral crop health, predictive weather, and agronomic advisory.',
    tech: ['Satellite Imagery', 'Disease CV', 'Soil Telemetry', 'Gov Schemes'],
    icon: Sprout,
    accent: '#ffb703',
  },
];

export default function Scene07Products({ onSelectProduct }: Scene07ProductsProps) {
  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 font-mono text-xs text-[#00f5a0] tracking-widest uppercase mb-4">
            <Layers className="w-4 h-4" />
            <span>PRODUCT ECOSYSTEM // AUTONOMOUS ARTIFACTS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white uppercase leading-none mb-6">
            Engineered <br />
            <span className="text-[#00e5ff]">artifacts.</span>
          </h2>
          <p className="font-mono text-base sm:text-xl text-white/60 max-w-2xl leading-relaxed">
            Not speculative concepts. Grounded software products built to solve foundational
            domain challenges in law, commerce, and agriculture.
          </p>
        </div>

        {/* 3 Physical-Feeling Product Environments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((prod) => {
            const Icon = prod.icon;
            return (
              <div
                key={prod.name}
                onClick={() => {
                  soundEngine.playCinematicTransition();
                  if (onSelectProduct) onSelectProduct(prod.sceneIndex);
                }}
                onMouseEnter={() => soundEngine.playHoverBlip()}
                data-cursor="enter"
                data-cursor-text="INSPECT"
                className="group relative p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-black/80 backdrop-blur-xl hover:border-white/30 transition-all duration-500 flex flex-col justify-between cursor-pointer overflow-hidden shadow-2xl hover:-translate-y-2"
              >
                {/* Top glow accent */}
                <div
                  className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-15 transition-opacity group-hover:opacity-30"
                  style={{ backgroundColor: prod.accent }}
                />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase">
                      {prod.category}
                    </span>
                    <Icon className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-3 font-mono">
                    {prod.name}
                  </h3>

                  <p className="text-xs text-white/70 leading-relaxed font-mono mb-6">
                    {prod.tagline}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {prod.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-white/50 group-hover:text-[#00e5ff] transition-colors">
                    <span>ENTER SYSTEM</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
