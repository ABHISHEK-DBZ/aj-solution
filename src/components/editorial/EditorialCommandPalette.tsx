'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  CornerDownLeft,
  Grid3x3,
  Volume2,
  VolumeX,
  Copy,
  FileCode2,
  Compass,
  X,
} from 'lucide-react';

export interface CommandAction {
  id: string;
  group: 'NAVIGATE' | 'PROJECT SPECS' | 'ACTIONS';
  label: string;
  hint?: string;
  keywords?: string;
  icon: 'nav' | 'spec' | 'grid' | 'sound' | 'copy' | 'external';
  run: () => void;
}

interface EditorialCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenSpec: (specId: string) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNotify: (message: string) => void;
}

export default function EditorialCommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenSpec,
  showGrid,
  onToggleGrid,
  soundEnabled,
  onToggleSound,
  onNotify,
}: EditorialCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const email = 'abhishek@lexacore.in';
    const orcid = '0009-0000-7724-1273';

    return [
      // Navigate
      { id: 'nav-hero', group: 'NAVIGATE', label: 'Hero / Index', hint: '01', keywords: 'top home start', icon: 'nav', run: () => onNavigate('hero') },
      { id: 'nav-about', group: 'NAVIGATE', label: 'About & Architecture Schematic', hint: '02', keywords: 'vlsi bio systems', icon: 'nav', run: () => onNavigate('about') },
      { id: 'nav-work', group: 'NAVIGATE', label: 'Selected Works', hint: '03', keywords: 'projects portfolio', icon: 'nav', run: () => onNavigate('work') },
      { id: 'nav-experience', group: 'NAVIGATE', label: 'Leadership & Experience', hint: '04', keywords: 'career jobs founder google', icon: 'nav', run: () => onNavigate('experience') },
      { id: 'nav-signals', group: 'NAVIGATE', label: 'Signals & Honors', hint: '05', keywords: 'awards certifications adobe oracle mckinsey', icon: 'nav', run: () => onNavigate('signals') },
      { id: 'nav-stack', group: 'NAVIGATE', label: 'System Stack Matrix', hint: '06', keywords: 'tech skills verilog python fastapi nextjs qdrant', icon: 'nav', run: () => onNavigate('stack') },
      { id: 'nav-research', group: 'NAVIGATE', label: 'Research & Inquiry', hint: '07', keywords: 'orcid papers rag inference', icon: 'nav', run: () => onNavigate('research') },
      { id: 'nav-github', group: 'NAVIGATE', label: 'GitHub & 3D Activity Skyline', hint: '07.5', keywords: 'repos code open source', icon: 'nav', run: () => onNavigate('github') },
      { id: 'nav-contact', group: 'NAVIGATE', label: 'Initiate Contact', hint: '08', keywords: 'email hire collaborate', icon: 'nav', run: () => onNavigate('contact') },

      // Project Specs
      { id: 'spec-lexacore', group: 'PROJECT SPECS', label: 'Inspect Spec: LEXACORE', hint: 'AI × LEGAL', keywords: 'rag legal qdrant bm25 bns', icon: 'spec', run: () => onOpenSpec('lexacore') },
      { id: 'spec-khata', group: 'PROJECT SPECS', label: 'Inspect Spec: KHATACOPILOT', hint: 'AI × COMMERCE', keywords: 'voice hinglish whisper sqlite ledger', icon: 'spec', run: () => onOpenSpec('khatacopilot') },
      { id: 'spec-krishi', group: 'PROJECT SPECS', label: 'Inspect Spec: SMART KRISHI SAHAYAK', hint: 'AI × AGRI', keywords: 'ndvi vit agriculture sentinel mandi', icon: 'spec', run: () => onOpenSpec('krishi') },

      // Actions
      {
        id: 'act-copy-email',
        group: 'ACTIONS',
        label: 'Copy Email Address',
        hint: email,
        keywords: 'mail contact clipboard',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(email).then(
            () => onNotify(`Copied ${email}`),
            () => onNotify(`Email: ${email}`)
          );
        },
      },
      {
        id: 'act-copy-orcid',
        group: 'ACTIONS',
        label: 'Copy ORCID Identifier',
        hint: orcid,
        keywords: 'research id clipboard',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(orcid).then(
            () => onNotify(`Copied ORCID ${orcid}`),
            () => onNotify(`ORCID: ${orcid}`)
          );
        },
      },
      {
        id: 'act-grid',
        group: 'ACTIONS',
        label: showGrid ? 'Hide Swiss 12-Column Grid' : 'Show Swiss 12-Column Grid',
        hint: showGrid ? 'ON' : 'OFF',
        keywords: 'guides overlay layout',
        icon: 'grid',
        run: onToggleGrid,
      },
      {
        id: 'act-sound',
        group: 'ACTIONS',
        label: soundEnabled ? 'Mute Tactile Audio' : 'Enable Tactile Audio',
        hint: soundEnabled ? 'SFX ON' : 'SFX OFF',
        keywords: 'audio sfx sound mute',
        icon: 'sound',
        run: onToggleSound,
      },
      {
        id: 'act-github',
        group: 'ACTIONS',
        label: 'Open GitHub Profile',
        hint: 'EXTERNAL',
        keywords: 'ABHISHEK-DBZ code',
        icon: 'external',
        run: () => window.open('https://github.com/ABHISHEK-DBZ', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'ACTIONS',
        label: 'Open LinkedIn Profile',
        hint: 'EXTERNAL',
        keywords: 'social network connect',
        icon: 'external',
        run: () => window.open('https://www.linkedin.com/in/abhishek-jha-cse/', '_blank', 'noopener,noreferrer'),
      },
    ];
  }, [onNavigate, onOpenSpec, showGrid, onToggleGrid, soundEnabled, onToggleSound, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) =>
      `${a.label} ${a.group} ${a.hint ?? ''} ${a.keywords ?? ''}`.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  // Focus input & lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = window.setTimeout(() => {
      setQuery('');
      setActiveIndex(0);
      inputRef.current?.focus();
    }, 0);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, safeIndex, onClose]);

  if (!open) return null;

  const renderIcon = (kind: CommandAction['icon'], active: boolean) => {
    const cls = `w-3.5 h-3.5 shrink-0 ${active ? 'text-[#0B0B0B]' : 'text-[#8E8E8E]'}`;
    switch (kind) {
      case 'spec':
        return <FileCode2 className={cls} />;
      case 'grid':
        return <Grid3x3 className={cls} />;
      case 'sound':
        return soundEnabled ? <Volume2 className={cls} /> : <VolumeX className={cls} />;
      case 'copy':
        return <Copy className={cls} />;
      case 'external':
        return <ArrowUpRight className={cls} />;
      default:
        return <Compass className={cls} />;
    }
  };

  // Group items preserving filtered order
  const groups: CommandAction['group'][] = ['NAVIGATE', 'PROJECT SPECS', 'ACTIONS'];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        aria-label="Close command palette"
        onClick={onClose}
        className="fixed inset-0 bg-[#0B0B0B]/78 backdrop-blur-sm cursor-pointer"
      />

      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-xl bg-[#0F0F0D] border border-[#2A2A26] shadow-2xl overflow-hidden flex flex-col max-h-[74vh]"
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#252522]">
          <Search className="w-4 h-4 text-[#C8FF3D] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, open project spec, or run action..."
            className="w-full bg-transparent text-[#F2F0EA] placeholder:text-[#8E8E8E] font-mono text-xs focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1 text-[#8E8E8E] hover:text-[#F2F0EA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center font-mono text-xs text-[#8E8E8E]">
              No matching command for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            groups.map((groupName) => {
              const items = filtered
                .map((item, idx) => ({ item, idx }))
                .filter(({ item }) => item.group === groupName);
              if (items.length === 0) return null;

              return (
                <div key={groupName} className="mb-1">
                  <div className="px-4 py-1.5 font-mono text-[10px] tracking-widest text-[#8E8E8E] uppercase">
                    {groupName}
                  </div>
                  {items.map(({ item, idx }) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          item.run();
                          onClose();
                        }}
                        className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C8FF3D] text-[#0B0B0B] font-semibold'
                            : 'text-[#F2F0EA] hover:bg-[#171714]'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          {renderIcon(item.icon, active)}
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span
                          className={`text-[10px] uppercase tracking-wider shrink-0 flex items-center gap-1.5 ${
                            active ? 'text-[#0B0B0B]/80' : 'text-[#8E8E8E]'
                          }`}
                        >
                          {item.hint && <span>{item.hint}</span>}
                          {active && <CornerDownLeft className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-[#252522] flex items-center justify-between font-mono text-[10px] text-[#8E8E8E] bg-[#0B0B0B]">
          <div className="flex items-center gap-4">
            <span>↑↓ NAVIGATE</span>
            <span>↵ SELECT</span>
            <span>ESC CLOSE</span>
          </div>
          <span className="text-[#C8FF3D]">ABHISHEK JHA // CMD</span>
        </div>
      </div>
    </div>
  );
}
