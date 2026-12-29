'use client';

import React, { useState } from 'react';
import { DoorOpen, Calendar, Compass, Disc3, LayoutGrid } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';
import { WorksWheel, type WorksWheelItem } from '@/components/ui/works-wheel';
import MotionCard from '@/components/ui/MotionCard';
import ScrambleText from '@/components/ui/ScrambleText';

const EXPERIENCE_WORKS: WorksWheelItem[] = [
  {
    title: "2020 // AJ SOLUTION",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    href: "#aj-solution",
  },
  {
    title: "2021 // PRIME PROPERTY",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    href: "#prime-property",
  },
  {
    title: "2022 // FREELANCE ENG",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    href: "#freelance",
  },
  {
    title: "2024/25 // LEXACORE",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    href: "#lexacore",
  },
  {
    title: "2025 // KHATACOPILOT",
    image: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80",
    href: "#khatacopilot",
  },
  {
    title: "2025/26 // OPEN SOURCE",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    href: "#open-source",
  },
  {
    title: "2026 // GOOGLE AMBASSADOR",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    href: "#google-ambassador",
  },
  {
    title: "2026 // LAUNCHED GLOBAL",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    href: "#launched-global",
  },
];

const CHAPTERS = [
  {
    year: '2020',
    title: 'AJ SOLUTION',
    role: 'Founder / Developer',
    desc: 'Founded early technology practice building customized web solutions and automation scripts for businesses.',
  },
  {
    year: '2021',
    title: 'PRIME PROPERTY PARTNER',
    role: 'Technical Architect',
    desc: 'Engineered digital listing infrastructure, high-throughput search workflows, and user engagement pipelines.',
  },
  {
    year: '2022',
    title: 'FREELANCE',
    role: 'Full-Stack & Systems Engineer',
    desc: 'Designed bespoke software architectures, API integrations, and scalable client systems globally.',
  },
  {
    year: '2025/26',
    title: 'OPEN SOURCE',
    role: 'AI Researcher & Maintainer',
    desc: 'Architecting local RAG experiments, agentic workflows, and privacy-preserving inference pipelines.',
  },
  {
    year: '2026',
    title: 'GOOGLE STUDENT AMBASSADOR',
    role: 'Student Ambassador',
    desc: 'Fostering developer communities, orchestrating technical knowledge sharing, and promoting developer tools.',
  },
  {
    year: '2026',
    title: 'LAUNCHED GLOBAL',
    role: 'Global Ecosystem Contributor',
    desc: 'Collaborating on international technology ventures, product incubation, and builder networks.',
  },
];

export default function Scene11Experience() {
  const [viewMode, setViewMode] = useState<'wheel' | 'grid'>('wheel');
  const [selectedChapter, setSelectedChapter] = useState(0);

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
            <div className="glass-pill text-[#00f0ff]">
              <Compass className="w-3.5 h-3.5 text-[#00f0ff]" />
              <span>CHRONOLOGY // 3D EXPERIENCE TIMELINE</span>
            </div>

            {/* View Mode Toggle Button */}
            <div className="flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl font-mono text-xs">
              <button
                onClick={() => {
                  setViewMode('wheel');
                  soundEngine.playHoverBlip();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === 'wheel'
                    ? 'bg-[#00f0ff] text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Disc3 className="w-3.5 h-3.5" />
                <span>3D WHEEL</span>
              </button>
              <button
                onClick={() => {
                  setViewMode('grid');
                  soundEngine.playHoverBlip();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#00f0ff] text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>GRID CARDS</span>
              </button>
            </div>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none mb-4">
            <span className="gradient-silver">THE CORRIDOR</span> <br />
            <span className="gradient-cyber text-glow-cyan">OF EXPERIENCE.</span>
          </h2>
          <p className="font-mono text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Drag vertically, use the prev/next controls, or scroll naturally to explore Abhishek&apos;s career milestones from early automation into venture architecture.
          </p>
        </div>

        {/* 3D WORKS WHEEL EXPERIENCE */}
        {viewMode === 'wheel' ? (
          <div className="relative rounded-2xl border border-white/15 bg-black/75 backdrop-blur-2xl overflow-hidden shadow-2xl h-[32rem] sm:h-[36rem] mb-8">
            <div className="absolute top-4 left-6 z-10 font-mono text-[11px] text-white/50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span>DRAG TO ROTATE 3D DRUM • SCROLL CONTINUES FREELY</span>
            </div>
            <WorksWheel
              items={EXPERIENCE_WORKS}
              label="EXPERIENCE '20-'26"
              action="EXPLORE"
              className="bg-transparent text-white"
            />
          </div>
        ) : (
          /* Grid View Alternative */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {CHAPTERS.map((ch, idx) => {
              const isSelected = selectedChapter === idx;
              return (
                <MotionCard
                  key={ch.title}
                  enableTilt={true}
                  enableSpotlight={true}
                  spotlightColor={isSelected ? "rgba(0, 240, 255, 0.25)" : "rgba(0, 240, 255, 0.14)"}
                  onClick={() => {
                    setSelectedChapter(idx);
                    soundEngine.playLogicPulse(440 + idx * 50);
                  }}
                  onMouseEnter={() => soundEngine.playHoverBlip()}
                  data-cursor="explore"
                  className={`p-6 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#00f0ff] bg-[#00f0ff]/10 shadow-[0_0_30px_rgba(0,240,255,0.2)] -translate-y-1.5'
                      : 'hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs mb-4">
                      <span className="flex items-center gap-1.5 text-[#10b981] font-bold">
                        <Calendar className="w-3.5 h-3.5" />
                        {ch.year}
                      </span>
                      <span className="text-white/30 text-[10px]">DOOR 0{idx + 1}</span>
                    </div>

                    <h3 className="text-xl font-bold font-mono text-white mb-1 tracking-wide">
                      <ScrambleText text={ch.title} triggerOnHover={true} />
                    </h3>

                    <div className="text-xs text-[#00f0ff] font-mono mb-4">
                      {ch.role}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-mono">
                      {ch.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[11px]">
                    <span className={isSelected ? 'text-[#00f0ff]' : 'text-white/30'}>
                      {isSelected ? 'PORTAL ACTIVE' : 'OPEN PORTAL'}
                    </span>
                    <DoorOpen className={`w-4 h-4 ${isSelected ? 'text-[#00f0ff]' : 'text-white/30'}`} />
                  </div>
                </MotionCard>
              );
            })}
          </div>
        )}

        {/* Milestone Telemetry summary */}
        <div className="p-4 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md font-mono text-xs flex flex-wrap items-center justify-between gap-4 text-slate-300">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
            <span>TOTAL TIMELINE: 6 YEARS OF SYSTEM CRAFT &amp; VENTURE BUILDING</span>
          </div>
          <span className="text-[#10b981] text-[11px] font-semibold">ACTIVE STATUS // BUILDER &amp; FOUNDER</span>
        </div>
      </div>
    </section>
  );
}
