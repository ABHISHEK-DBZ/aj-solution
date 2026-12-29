'use client';

import React from 'react';

interface EditorialGridGuideProps {
  visible: boolean;
}

export default function EditorialGridGuide({ visible }: EditorialGridGuideProps) {
  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 px-6 sm:px-10 lg:px-14 select-none transition-opacity duration-300"
      aria-hidden="true"
    >
      <div className="w-full h-full grid grid-cols-12 gap-4 lg:gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-full border-x border-[#C8FF3D]/10 bg-[#C8FF3D]/[0.015] flex flex-col justify-between py-4"
          >
            <span className="font-mono text-[9px] text-[#C8FF3D]/30 pl-1">0{i + 1}</span>
            <span className="font-mono text-[9px] text-[#C8FF3D]/20 pl-1">COL</span>
          </div>
        ))}
      </div>
    </div>
  );
}
