'use client';

import React from 'react';

interface EditorialFooterProps {
  onBackToTop?: () => void;
}

export default function EditorialFooter({ onBackToTop }: EditorialFooterProps) {
  const scrollToTop = () => {
    if (onBackToTop) {
      onBackToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#0B0B0B] text-[#F2F0EA] border-t border-[#252522] py-12 px-6 sm:px-10 lg:px-14 font-mono text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-sm tracking-wider text-[#F2F0EA]">
            ABHISHEK JHA
          </span>
          <span className="text-[#8E8E8E] text-[11px]">
            AI × SYSTEMS × PRODUCT — MUMBAI, INDIA
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-6 text-[#8E8E8E] uppercase tracking-wider text-[11px]">
          <a
            href="mailto:abhishek@lexacore.in"
            className="hover:text-[#C8FF3D] hover:underline transition-colors"
          >
            EMAIL
          </a>
          <a
            href="https://www.linkedin.com/in/abhishek-jha-cse/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8FF3D] hover:underline transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href="https://github.com/ABHISHEK-DBZ"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8FF3D] hover:underline transition-colors"
          >
            GITHUB
          </a>
          <a
            href="https://orcid.org/0009-0000-7724-1273"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8FF3D] hover:underline transition-colors"
          >
            ORCID
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#F2F0EA] hover:text-[#C8FF3D] transition-colors cursor-pointer pl-4 border-l border-[#252522]"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[#252522] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] text-[#8E8E8E]">
        <span>© 2026 ABHISHEK JHA. ALL RIGHTS RESERVED.</span>
        <span>SWISS EDITORIAL × SYSTEMS ENGINEERING</span>
      </div>
    </footer>
  );
}
