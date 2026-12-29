'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { soundEngine } from '@/audio/soundEngine';

// Editorial Components
import EditorialPreloader from './editorial/EditorialPreloader';
import EditorialNav from './editorial/EditorialNav';
import EditorialCursor from './editorial/EditorialCursor';
import EditorialGridGuide from './editorial/EditorialGridGuide';
import EditorialIndexRail from './editorial/EditorialIndexRail';
import EditorialCommandPalette from './editorial/EditorialCommandPalette';
import EditorialHero from './editorial/EditorialHero';
import EditorialAbout from './editorial/EditorialAbout';
import EditorialMarquee from './editorial/EditorialMarquee';
import EditorialProjects from './editorial/EditorialProjects';
import EditorialExperience from './editorial/EditorialExperience';
import EditorialSignals from './editorial/EditorialSignals';
import EditorialStack from './editorial/EditorialStack';
import EditorialResearch from './editorial/EditorialResearch';
import EditorialGithub from './editorial/EditorialGithub';
import EditorialContact from './editorial/EditorialContact';
import EditorialFooter from './editorial/EditorialFooter';

export default function PortfolioExperience() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showGrid, setShowGrid] = useState(false);
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [externalSpecId, setExternalSpecId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setMuted(!next);
      if (next) {
        soundEngine.playLogicPulse(920);
        showToast('Tactile audio enabled');
      } else {
        showToast('Audio muted');
      }
      return next;
    });
  }, [showToast]);

  const handleToggleGrid = useCallback(() => {
    setShowGrid((prev) => {
      const next = !prev;
      if (soundEnabled) soundEngine.playLogicPulse(next ? 780 : 520);
      showToast(next ? '12-column Swiss grid visible' : '12-column Swiss grid hidden');
      return next;
    });
  }, [soundEnabled, showToast]);

  // Global Cmd/Ctrl + K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !commandOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [commandOpen]);

  // Initialize Lenis + GSAP ScrollTrigger synchronization
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.setTimeout(() => setIsPreloaded(true), 0);
      return () => window.clearTimeout(id);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Sync Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const sections = ['hero', 'about', 'work', 'experience', 'signals', 'stack', 'research', 'github', 'contact'];
    let sectionEls: (HTMLElement | null)[] = [];
    const cacheSections = () => {
      sectionEls = sections.map((id) => document.getElementById(id));
    };

    // Throttle to one layout read per frame and only re-render when the section changes.
    let raf = 0;
    const updateActiveSection = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (let i = 0; i < sectionEls.length; i++) {
        const el = sectionEls[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.4 && rect.bottom >= vh * 0.4) {
          setActiveSection((prev) => (prev === sections[i] ? prev : sections[i]));
          break;
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveSection);
    };
    const onResize = () => {
      cacheSections();
      onScroll();
    };

    cacheSections();
    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      gsap.ticker.remove(updateTicker);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      lenis.destroy();
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    if (soundEnabled) soundEngine.playLogicPulse(640);
    const el = document.getElementById(sectionId);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.15, offset: 0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [soundEnabled]);

  const handleOpenSpecFromCommand = useCallback((specId: string) => {
    handleNavigate('work');
    setExternalSpecId(specId);
  }, [handleNavigate]);

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F2F0EA] font-sans selection:bg-[#C8FF3D] selection:text-[#0B0B0B]">
      {/* Swiss Editorial Preloader */}
      {!isPreloaded && (
        <EditorialPreloader onComplete={() => setIsPreloaded(true)} />
      )}

      {/* Editorial Noise Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-20 editorial-noise opacity-40 mix-blend-overlay"
        aria-hidden="true"
      />

      {/* Swiss 12-Column Grid Lines Overlay */}
      <EditorialGridGuide visible={showGrid} />

      {/* Restrained Custom Editorial Cursor */}
      <EditorialCursor />

      {/* Right-Edge Chapter Index Rail */}
      <EditorialIndexRail activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Cmd+K Command Palette */}
      <EditorialCommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
        onOpenSpec={handleOpenSpecFromCommand}
        showGrid={showGrid}
        onToggleGrid={handleToggleGrid}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNotify={showToast}
      />

      {/* Editorial Navigation */}
      <EditorialNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        showGrid={showGrid}
        onToggleGrid={handleToggleGrid}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-[85] px-4 py-2.5 bg-[#0B0B0B] border border-[#C8FF3D] text-[#F2F0EA] font-mono text-[11px] tracking-wider uppercase flex items-center gap-2.5 shadow-2xl"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Structured Editorial Sections */}
      <main className="relative z-10 w-full flex flex-col">
        {/* 01: Hero (Black) */}
        <EditorialHero
          isPreloaded={isPreloaded}
          onExploreClick={() => handleNavigate('about')}
        />

        {/* 02: About (Warm White) */}
        <EditorialAbout />

        {/* Inter-Section Marquee (Warm Neutral) */}
        <EditorialMarquee theme="light" />

        {/* 03: Selected Work (Black / Graphite / Neutral Cards) */}
        <EditorialProjects
          externalSpecId={externalSpecId}
          onClearExternalSpec={() => setExternalSpecId(null)}
        />

        {/* Inter-Section Marquee (Dark) */}
        <EditorialMarquee theme="dark" />

        {/* 04: Experience (Warm White) */}
        <EditorialExperience />

        {/* 05: Signals & Recognition (Black) */}
        <EditorialSignals />

        {/* 06: System Stack (Black) */}
        <EditorialStack />

        {/* 07: Research & Inquiry (Dark Graphite) */}
        <EditorialResearch />

        {/* 07.5: GitHub Terminal & Repositories (Black) */}
        <EditorialGithub />

        {/* 08: Contact Visual Climax (Warm White) */}
        <EditorialContact />

        {/* Minimal Footer */}
        <EditorialFooter onBackToTop={() => handleNavigate('hero')} />
      </main>
    </div>
  );
}
