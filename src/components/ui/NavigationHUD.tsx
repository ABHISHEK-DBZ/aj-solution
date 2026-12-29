'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Eye, Sparkles, Terminal, Sun, Moon } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

interface NavigationHUDProps {
  scrollProgress: number; // 0.0 to 1.0
  activeScene: number;
  fps: number;
  reducedMotion: boolean;
  theme?: 'dark' | 'light';
  onToggleReducedMotion: () => void;
  onToggleTheme?: () => void;
  onJumpToScene: (index: number) => void;
}

const SCENE_NAMES = [
  '01 // VOID',
  '02 // DIGITAL LOGIC',
  '03 // KNOWLEDGE GRAPH',
  '04 // THE INTELLIGENCE CORE',
  '05 // AI PIPELINE',
  '06 // LEXACORE ARCHIVE',
  '07 // PRODUCT WORLD',
  '08 // KHATACOPILOT',
  '09 // KRISHI SAHAYAK',
  '10 // THE ENGINEER',
  '11 // EXPERIENCE',
  '12 // COMMUNITY',
  '13 // RESEARCH',
  '14 // GITHUB REPOS',
  '15 // THE BUILDER',
];

export default function NavigationHUD({
  scrollProgress,
  activeScene,
  fps,
  reducedMotion,
  theme = 'dark',
  onToggleReducedMotion,
  onToggleTheme,
  onJumpToScene,
}: NavigationHUDProps) {
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());

  const handleToggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    soundEngine.setMuted(nextState);
    if (!nextState) {
      soundEngine.playLogicPulse(660);
    }
  };

  return (
    <>
      {/* TOP TECHNICAL HEADER */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between pointer-events-none select-none text-white font-mono text-xs">
        {/* Identity & Current Node */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
            <span className="font-bold tracking-widest text-[#00f0ff] uppercase">
              ABHISHEK JHA
            </span>
          </div>
          <span className="text-white/40 hidden md:inline">|</span>
          <span className="text-white/70 tracking-wider hidden md:inline">
            THE SYSTEM BUILDER
          </span>
          <span className="px-2 py-0.5 rounded-sm bg-white/10 text-[10px] text-[#10b981] tracking-wider border border-[#10b981]/30 hidden lg:inline">
            NODE {String(activeScene + 1).padStart(3, '0')} // ONLINE
          </span>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2.5 pointer-events-auto">
          {/* Light / Dark Mode Toggle */}
          {onToggleTheme && (
            <button
              onClick={() => {
                soundEngine.playLogicPulse(750);
                onToggleTheme();
              }}
              data-cursor="explore"
              data-cursor-text={theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 hover:bg-white/10 border border-white/15 hover:border-[#00f0ff]/50 backdrop-blur-md transition-all duration-200 text-[11px] tracking-wider text-white/90 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#ffb703]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#00f0ff]" />
              )}
              <span className="hidden sm:inline">
                {theme === 'dark' ? 'LIGHT' : 'DARK'}
              </span>
            </button>
          )}

          {/* Sound Toggle Button with Procedural EQ */}
          <button
            onClick={handleToggleSound}
            data-cursor="explore"
            data-cursor-text={isMuted ? 'AUDIO ON' : 'MUTE'}
            aria-label={isMuted ? 'Enable procedural audio' : 'Mute audio'}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 hover:bg-white/10 border border-white/15 hover:border-[#00f0ff]/50 backdrop-blur-md transition-all duration-200 text-[11px] tracking-wider text-white/90 cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-white/50" />
            ) : (
              <div className="flex items-end gap-0.5 h-3.5 w-3.5">
                <span className="w-0.5 bg-[#00f0ff] animate-[pulse_0.4s_ease-in-out_infinite] h-2" />
                <span className="w-0.5 bg-[#00f0ff] animate-[pulse_0.6s_ease-in-out_infinite_0.1s] h-3.5" />
                <span className="w-0.5 bg-[#00f0ff] animate-[pulse_0.5s_ease-in-out_infinite_0.2s] h-2.5" />
              </div>
            )}
            <span className="hidden sm:inline">
              {isMuted ? 'SOUND: OFF' : 'SOUND: LIVE'}
            </span>
          </button>

          {/* Reduced Motion Toggle */}
          <button
            onClick={() => {
              soundEngine.playHoverBlip();
              onToggleReducedMotion();
            }}
            data-cursor="explore"
            data-cursor-text="TOGGLE MOTION"
            aria-label="Toggle reduced motion"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border backdrop-blur-md text-[11px] tracking-wider transition-all duration-200 cursor-pointer ${
              reducedMotion
                ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff]'
                : 'bg-black/40 hover:bg-white/10 border-white/15 text-white/90'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {reducedMotion ? 'STATIC' : '3D'}
            </span>
          </button>

          {/* Quick CTA jump */}
          <button
            onClick={() => {
              soundEngine.playCinematicTransition();
              onJumpToScene(14);
            }}
            data-cursor="build"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#00f0ff] hover:bg-[#10b981] text-black font-bold tracking-wider text-[11px] transition-colors duration-200 cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.3)]"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>LET&apos;S BUILD</span>
          </button>
        </div>
      </header>

      {/* LEFT MINIMAL STORY TIMELINE (DESKTOP) */}
      <nav
        aria-label="Narrative scenes"
        className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-2 pointer-events-auto mix-blend-difference font-mono text-[10px] text-white/50 select-none"
      >
        <div className="text-[9px] uppercase tracking-widest text-[#00e5ff] mb-1 font-semibold">
          STORYLINE
        </div>
        {SCENE_NAMES.map((name, idx) => {
          const isActive = idx === activeScene;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEngine.playLogicPulse(440 + idx * 40);
                onJumpToScene(idx);
              }}
              data-cursor="explore"
              className={`flex items-center gap-3 text-left transition-all duration-200 group ${
                isActive ? 'text-white font-bold translate-x-1' : 'hover:text-white/80'
              }`}
            >
              <span
                className={`h-px transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]'
                    : 'w-2 bg-white/20 group-hover:w-3 group-hover:bg-white/60'
                }`}
              />
              <span className={isActive ? 'text-[#00e5ff]' : ''}>{name}</span>
            </button>
          );
        })}
      </nav>

      {/* BOTTOM TECHNICAL TELEMETRY BAR */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 px-6 py-3 flex items-center justify-between pointer-events-none mix-blend-difference select-none text-white font-mono text-[11px] border-t border-white/5">
        <div className="flex items-center gap-4">
          <span className="text-white/40">SYS.PROGRESS:</span>
          <span className="text-[#00e5ff] font-bold">
            {Math.round(scrollProgress * 100)}%
          </span>
          <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden hidden sm:block">
            <div
              className="h-full bg-gradient-to-r from-[#00e5ff] to-[#00f5a0] transition-all duration-150"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-white/40">ENGINE:</span>
          <span className="hidden md:inline text-white/70">THREE.JS / WEBGL2 / GLSL</span>
          <span className="text-white/40">|</span>
          <span className="text-[#00f5a0] font-semibold">{fps} FPS</span>
        </div>
      </footer>
    </>
  );
}
