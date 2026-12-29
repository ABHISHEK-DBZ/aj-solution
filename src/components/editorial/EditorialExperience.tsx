'use client';

import React, { useState } from 'react';

interface ExperienceItem {
  id: string;
  idx: string;
  org: string;
  role: string;
  period: string;
  location: string;
  scope: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'aj-solution',
    idx: '01',
    org: 'AJ SOLUTION',
    role: 'Founder & CEO',
    period: '2020 — PRESENT',
    location: 'MUMBAI, IN',
    scope: 'Leading end-to-end design and engineering of enterprise AI automation workflows, high-throughput microservices, and bespoke software products.',
  },
  {
    id: 'google-ambassador',
    idx: '02',
    org: 'GOOGLE STUDENT AMBASSADOR',
    role: 'Campus Leader & AI Advocate',
    period: '2026 — PRESENT',
    location: 'CAMPUS / IN',
    scope: 'Spearheading student developer enablement, technical workshops on Google Cloud & Vertex AI, and fostering campus builder communities.',
  },
  {
    id: 'launched-global',
    idx: '03',
    org: 'LAUNCHED GLOBAL',
    role: 'Campus Ambassador',
    period: '2026 — PRESENT',
    location: 'GLOBAL / REMOTE',
    scope: 'Mentoring prospective founders and technical students in product validation, iterative shipping, and early venture formation.',
  },
  {
    id: 'gssoc',
    idx: '04',
    org: 'GIRLSCRIPT SUMMER OF CODE',
    role: 'Open-Source Contributor',
    period: '2023 — 2024',
    location: 'REMOTE',
    scope: 'Authored production pull requests across developer utility toolchains, CLI packages, and community repositories.',
  },
  {
    id: 'prime-property',
    idx: '05',
    org: 'PRIME PROPERTY PARTNER',
    role: 'Founder & CEO',
    period: '2021 — 2024',
    location: 'MUMBAI, IN',
    scope: 'Architected automated CRM distribution and commercial real estate portfolio intelligence algorithms.',
  },
  {
    id: 'freelance',
    idx: '06',
    org: 'UPWORK / INDEPENDENT',
    role: 'Full Stack & AI Systems Engineer',
    period: '2022 — 2025',
    location: 'GLOBAL CLIENTELE',
    scope: 'Delivered mission-critical backend infrastructures, vector search microservices, and production web applications with 100% client satisfaction.',
  },
];

export default function EditorialExperience() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="experience"
      className="relative w-full bg-[#F2F0EA] text-[#0B0B0B] py-24 sm:py-36 px-6 sm:px-10 lg:px-14 border-t border-[#0B0B0B]/10"
    >
      {/* Header */}
      <div className="w-full flex items-center justify-between border-b border-[#0B0B0B]/15 pb-8 mb-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold tracking-widest text-[#0B0B0B]">
            04
          </span>
          <span className="w-8 h-[1px] bg-[#0B0B0B]/30" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#52524C]">
            LEADERSHIP &amp; EXPERIENCE
          </span>
        </div>

        <span className="font-mono text-xs text-[#52524C] uppercase tracking-wider hidden sm:inline-block">
          CAREER CHRONOLOGY
        </span>
      </div>

      {/* Strict Tabular Editorial Ledger */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        className="border-t border-[#0B0B0B]/15 flex flex-col"
      >
        {EXPERIENCES.map((exp, idx) => {
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && !isHovered;
          return (
            <div
              key={exp.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              className={`group relative border-b border-[#0B0B0B]/15 py-8 sm:py-10 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline transition-[background-color,color,opacity] duration-200 ${
                isHovered
                  ? 'bg-[#0B0B0B] text-[#F2F0EA]'
                  : isDimmed
                  ? 'opacity-45 text-[#0B0B0B]'
                  : 'text-[#0B0B0B]'
              }`}
            >
              {/* Index & Timeline (3 cols) */}
              <div className="md:col-span-3 flex items-baseline gap-4 font-mono text-xs">
                <span className={`font-semibold tabular-nums ${isHovered ? 'text-[#C8FF3D]' : 'text-[#0B0B0B]'}`}>
                  {exp.idx}
                </span>
                <span className={`text-[11px] tracking-wider tabular-nums ${isHovered ? 'text-[#F2F0EA]/85' : 'text-[#52524C]'}`}>
                  {exp.period}
                </span>
              </div>

              {/* Organization & Role (4 cols) */}
              <div className="md:col-span-4 flex flex-col gap-1">
                <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight transition-transform duration-300 ${isHovered ? 'translate-x-2 text-[#F2F0EA]' : 'text-[#0B0B0B]'}`}>
                  {exp.org}
                </h3>
                <span className={`font-mono text-xs font-medium ${isHovered ? 'text-[#C8FF3D]' : 'text-[#52524C]'}`}>
                  {exp.role} {'//'} {exp.location}
                </span>
              </div>

              {/* Architectural Scope & Impact (5 cols) */}
              <div className={`md:col-span-5 font-mono text-xs leading-relaxed ${isHovered ? 'text-[#F2F0EA]/85' : 'text-[#0B0B0B]/80'}`}>
                <p className={`pl-4 py-1 border-l ${isHovered ? 'border-[#C8FF3D]' : 'border-[#0B0B0B]/20'}`}>
                  {exp.scope}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ledger Footnote */}
      <div className="mt-12 pt-6 border-t border-[#0B0B0B]/15 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#52524C]">
        <span className="text-[#0B0B0B] font-semibold">ALL POSITIONS VERIFIABLE &amp; HELD IN GOOD STANDING</span>
        <span>MUMBAI / GLOBAL AGNOSTIC</span>
      </div>
    </section>
  );
}
