'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Search } from 'lucide-react';

interface EditorialNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'research', label: 'RESEARCH' },
];

export default function EditorialNav({
  activeSection,
  onNavigate,
  showGrid,
  onToggleGrid,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
}: EditorialNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled((prev) => {
        const next = window.scrollY > 50;
        return prev === next ? prev : next;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-[padding,background-color,border-color] duration-200 ${
          scrolled
            ? 'py-3.5 bg-[#0B0B0B]/92 backdrop-blur-md border-b border-[#252522]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="w-full px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          {/* Top-left: AJ */}
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="group flex items-center gap-2 text-left cursor-pointer"
            aria-label="Back to top"
          >
            <span className="font-mono text-sm tracking-widest font-semibold text-[#F2F0EA] group-hover:text-[#C8FF3D] transition-colors">
              AJ
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#C8FF3D] opacity-80" />
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#8E8E8E] tracking-wider">
              ABHISHEK JHA
            </span>
          </button>

          {/* Top-center: WORK / ABOUT / EXPERIENCE / RESEARCH */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8 lg:gap-12">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative text-[12px] font-mono tracking-widest uppercase transition-colors cursor-pointer ${
                    isActive ? 'text-[#F2F0EA] font-semibold' : 'text-[#8E8E8E] hover:text-[#F2F0EA]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
                    )}
                    {item.label}
                  </span>
                  <span
                    className={`absolute -bottom-1 left-0 h-[1px] bg-[#C8FF3D] transition-[width,opacity] duration-200 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-40'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Top-right: CMD K / SFX / GRID / CONTACT / MENU */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenCommand}
              title="Open Command Palette (Ctrl/Cmd + K)"
              className="hidden sm:flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[#252522] text-[#8E8E8E] hover:text-[#F2F0EA] hover:border-[#C8FF3D] transition-colors cursor-pointer"
            >
              <Search className="w-3 h-3" />
              <span className="hidden lg:inline">CMD</span>
              <span className="text-[10px] text-[#C8FF3D]">⌘K</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute tactile audio' : 'Enable tactile audio'}
              title={soundEnabled ? 'Audio ON — click to mute' : 'Enable subtle procedural audio'}
              className={`hidden md:flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2 py-1 border transition-colors cursor-pointer ${
                soundEnabled
                  ? 'border-[#C8FF3D] text-[#C8FF3D] bg-[#C8FF3D]/10'
                  : 'border-[#252522] text-[#8E8E8E] hover:text-[#F2F0EA] hover:border-[#8E8E8E]'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
              <span className="hidden xl:inline text-[10px]">{soundEnabled ? 'SFX' : 'MUTE'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleGrid}
              aria-pressed={showGrid}
              title="Toggle Swiss 12-Column Grid Lines"
              className={`hidden lg:flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border transition-colors cursor-pointer ${
                showGrid
                  ? 'border-[#C8FF3D] text-[#C8FF3D] bg-[#C8FF3D]/10'
                  : 'border-[#252522] text-[#8E8E8E] hover:text-[#F2F0EA] hover:border-[#8E8E8E]'
              }`}
            >
              <span className="text-[10px]">GRID</span>
              <span className="font-bold">{showGrid ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-[12px] font-mono tracking-widest uppercase text-[#F2F0EA] hover:text-[#C8FF3D] transition-colors cursor-pointer"
            >
              CONTACT
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden text-[12px] font-mono tracking-widest uppercase text-[#8E8E8E] hover:text-[#F2F0EA] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </div>

        {/* Global Signature Scroll Progress Line (GPU-composited scaleX) */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-transparent overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full bg-[#C8FF3D] origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 bg-[#0B0B0B] flex flex-col justify-between px-8 py-24 md:hidden"
        >
          <div className="flex flex-col gap-7">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E]">
              INDEX / NAVIGATION
            </span>
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.id);
                }}
                className={`text-left text-3xl font-semibold tracking-tight transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#C8FF3D]'
                    : 'text-[#F2F0EA] hover:text-[#C8FF3D]'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#8E8E8E]">0{idx + 1}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('github');
              }}
              className="text-left text-3xl font-semibold tracking-tight text-[#F2F0EA] hover:text-[#C8FF3D] transition-colors flex items-center justify-between cursor-pointer"
            >
              <span>GITHUB</span>
              <span className="font-mono text-xs text-[#8E8E8E]">05</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="text-left text-3xl font-semibold tracking-tight text-[#C8FF3D] transition-colors flex items-center justify-between pt-4 border-t border-[#252522] cursor-pointer"
            >
              <span>CONTACT</span>
              <span className="font-mono text-xs text-[#C8FF3D]">06</span>
            </button>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs text-[#8E8E8E] pt-8 border-t border-[#252522]">
            <span>ABHISHEK JHA</span>
            <span>MUMBAI / INDIA</span>
            <span className="text-[#C8FF3D]">AI × SYSTEMS × PRODUCT</span>
          </div>
        </div>
      )}
    </>
  );
}
