'use client';

import React from 'react';

interface EditorialMarqueeProps {
  theme?: 'dark' | 'light';
  items?: string[];
}

const DEFAULT_ITEMS = [
  'AI BUILDER',
  '/',
  'FOUNDER',
  '/',
  'ENGINEER',
  '/',
  'RESEARCHER',
  '/',
  'PRODUCT BUILDER',
  '/',
];

export default function EditorialMarquee({
  theme = 'dark',
  items = DEFAULT_ITEMS,
}: EditorialMarqueeProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`w-full overflow-hidden select-none border-y transition-colors py-4 sm:py-6 ${
        isDark
          ? 'bg-[#0B0B0B] text-[#F2F0EA] border-[#252522]'
          : 'bg-[#ECEAE4] text-[#0B0B0B] border-[#0B0B0B]/10'
      }`}
    >
      <div className="flex w-max items-center animate-marquee cursor-default">
        {/* First repetition */}
        <div className="flex items-center gap-8 sm:gap-12 px-6 sm:px-12 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tighter uppercase whitespace-nowrap">
          {items.map((item, i) => (
            <span
              key={`m1-${i}`}
              className={item === '/' ? (isDark ? 'text-[#C8FF3D]' : 'text-[#0B0B0B]/40') : ''}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Second repetition for seamless loop */}
        <div
          aria-hidden="true"
          className="flex items-center gap-8 sm:gap-12 px-6 sm:px-12 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tighter uppercase whitespace-nowrap"
        >
          {items.map((item, i) => (
            <span
              key={`m2-${i}`}
              className={item === '/' ? (isDark ? 'text-[#C8FF3D]' : 'text-[#0B0B0B]/40') : ''}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
