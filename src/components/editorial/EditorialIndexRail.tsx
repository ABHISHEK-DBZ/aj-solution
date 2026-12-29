'use client';

import React from 'react';

interface EditorialIndexRailProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const CHAPTERS = [
  { id: 'hero', num: '01', label: 'INDEX' },
  { id: 'about', num: '02', label: 'ABOUT' },
  { id: 'work', num: '03', label: 'WORKS' },
  { id: 'experience', num: '04', label: 'CAREER' },
  { id: 'signals', num: '05', label: 'SIGNALS' },
  { id: 'stack', num: '06', label: 'STACK' },
  { id: 'research', num: '07', label: 'RESEARCH' },
  { id: 'github', num: '07.5', label: 'GITHUB' },
  { id: 'contact', num: '08', label: 'CONTACT' },
];

export default function EditorialIndexRail({
  activeSection,
  onNavigate,
}: EditorialIndexRailProps) {
  return (
    <aside
      aria-label="Chapter progress navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 bg-[#0B0B0B]/88 backdrop-blur-md border border-[#252522] px-2.5 py-3 shadow-lg"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeSection === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => onNavigate(ch.id)}
            aria-label={`Jump to ${ch.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-2 py-0.5 cursor-pointer"
          >
            {/* Hover tooltip floating cleanly to the left (never clips right edge!) */}
            <span
              className="pointer-events-none absolute right-full mr-3 px-2 py-1 bg-[#0B0B0B] border border-[#252522] font-mono text-[9px] tracking-widest text-[#F2F0EA] whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-150"
            >
              {ch.num} · {ch.label}
            </span>

            <span
              className={`font-mono text-[9px] tabular-nums transition-colors duration-150 ${
                isActive ? 'text-[#C8FF3D] font-semibold' : 'text-[#8E8E8E] group-hover:text-[#F2F0EA]'
              }`}
            >
              {ch.num}
            </span>

            <span
              className={`h-[2px] transition-[width,background-color] duration-200 ${
                isActive
                  ? 'w-4 bg-[#C8FF3D]'
                  : 'w-2 bg-[#F2F0EA]/35 group-hover:w-3.5 group-hover:bg-[#F2F0EA]'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
