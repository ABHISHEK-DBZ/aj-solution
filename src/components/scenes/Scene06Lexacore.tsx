'use client';

import React, { useState } from 'react';
import { Shield, Lock, AlertTriangle, CheckCircle2, RefreshCw, Scale } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';
import MotionCard from '@/components/ui/MotionCard';
import ScrambleText from '@/components/ui/ScrambleText';

export default function Scene06Lexacore() {
  const [privacyWallActive, setPrivacyWallActive] = useState(true);
  const [verificationGlitch, setVerificationGlitch] = useState(false);
  const [rejectedCitation, setRejectedCitation] = useState(false);

  const triggerVerificationMoment = () => {
    setVerificationGlitch(true);
    soundEngine.playGlitchReject();

    setTimeout(() => {
      setRejectedCitation(true);
      setVerificationGlitch(false);
    }, 1200);
  };

  const resetVerificationMoment = () => {
    setRejectedCitation(false);
    setVerificationGlitch(false);
    soundEngine.playLogicPulse(600);
  };

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header & Product Identity */}
        <div className="mb-12">
          <div className="glass-pill text-[#00f0ff] mb-4">
            <Scale className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>VENTURE 01 // PRECISION LEGAL INTELLIGENCE</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-none mb-3">
                <span className="gradient-silver">LEXA</span>
                <span className="gradient-cyber text-glow-cyan">CORE</span>
              </h2>
              <p className="font-mono text-base sm:text-xl text-slate-300 tracking-wide">
                &ldquo;Precision Legal Intelligence. Localized. Private. Absolute.&rdquo;
              </p>
            </div>

            <div className="glass-panel p-4 rounded-xl font-mono text-xs">
              <span className="text-slate-400 block text-[10px] tracking-wider uppercase">EXECUTIVE LEADERSHIP</span>
              <span className="text-white font-bold text-base block">ABHISHEK JHA</span>
              <span className="text-[#10b981] font-semibold text-xs">FOUNDER &amp; CEO</span>
            </div>
          </div>

          {/* Legal AI Pipeline Flow */}
          <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-300">
            {['DOCUMENT', 'METADATA', 'KNOWLEDGE GRAPH', 'HYBRID RETRIEVAL', 'LLM', 'VERIFIED OUTPUT'].map(
              (step, idx, arr) => (
                <React.Fragment key={step}>
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white font-semibold">
                    {step}
                  </span>
                  {idx < arr.length - 1 && <span className="text-[#00f0ff] font-bold">&rarr;</span>}
                </React.Fragment>
              )
            )}
          </div>
        </div>

        {/* Two Interactive Pillars: Privacy Wall & Verification Moment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Pillar 1: Interactive Privacy Wall */}
          <MotionCard
            enableTilt={true}
            enableSpotlight={true}
            spotlightColor="rgba(16, 185, 129, 0.16)"
            className="p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white font-mono text-sm font-bold">
                  <Lock className="w-4 h-4 text-[#10b981]" />
                  <span>AIR-GAPPED PRIVACY WALL</span>
                </div>
                <button
                  onClick={() => {
                    setPrivacyWallActive(!privacyWallActive);
                    soundEngine.playHoverBlip();
                  }}
                  data-cursor="explore"
                  className="px-2.5 py-1 rounded text-[10px] font-mono border border-white/20 bg-white/5 hover:bg-white/15 text-white/80 cursor-pointer"
                >
                  TOGGLE ENCLAVE
                </button>
              </div>

              <p className="text-xs text-slate-300 font-mono leading-relaxed mb-6">
                Legal briefs and privileged case files never egress into third-party cloud training pools.
                Inference occurs strictly within localized compute enclosures.
              </p>

              {/* Visual Enclave Simulation */}
              <div
                className={`p-5 rounded-lg border transition-all duration-500 font-mono text-xs ${
                  privacyWallActive
                    ? 'border-[#10b981]/50 bg-[#10b981]/5 shadow-[0_0_25px_rgba(16,185,129,0.15)]'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold">LOCAL BOUNDARY STATUS</span>
                  <span className={privacyWallActive ? 'text-[#10b981]' : 'text-white/40'}>
                    <ScrambleText
                      text={privacyWallActive ? '[ SECURED // ZERO EXTERNAL EGRESS ]' : '[ BYPASS MODE ]'}
                      triggerOnHover={true}
                    />
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      privacyWallActive ? 'w-full bg-[#10b981]' : 'w-1/3 bg-white/30'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-slate-400">
              * Controlled on-premise execution architecture.
            </div>
          </MotionCard>

          {/* Pillar 2: Lexacore Hero Moment (Citation Verification Rejection) */}
          <MotionCard
            enableTilt={true}
            enableSpotlight={true}
            spotlightColor={verificationGlitch ? 'rgba(255, 59, 87, 0.3)' : 'rgba(0, 240, 255, 0.18)'}
            className={`p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
              verificationGlitch
                ? 'border-[#ff3b57] bg-[#ff3b57]/15 shadow-[0_0_35px_rgba(255,59,87,0.4)] animate-pulse'
                : rejectedCitation
                ? 'border-[#ff3b57]/60'
                : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 font-mono text-sm font-bold text-white">
                  <Shield className="w-4 h-4 text-[#00f0ff]" />
                  <span>CITATION VERIFIER (HERO MOMENT)</span>
                </div>

                {rejectedCitation && (
                  <button
                    onClick={resetVerificationMoment}
                    data-cursor="explore"
                    className="flex items-center gap-1 text-[10px] font-mono text-white/50 hover:text-white"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>RESET</span>
                  </button>
                )}
              </div>

              {!rejectedCitation && !verificationGlitch && (
                <div>
                  <div className="p-4 rounded border border-white/10 bg-white/5 font-mono text-xs text-white/80 mb-4">
                    <span className="text-[#00e5ff] block mb-1">PROPOSED CASE REFERENCE:</span>
                    &ldquo;Kesavananda Bharati v. State of Kerala (1973) 4 SCC 225 — Art. 368 [SEC. 14B FABRICATED]&rdquo;
                  </div>
                  <p className="text-xs text-white/60 font-mono mb-4 leading-relaxed">
                    Test the system&apos;s anti-hallucination defense by injecting a fabricated citation.
                  </p>
                  <button
                    onClick={triggerVerificationMoment}
                    data-cursor="glitch"
                    data-cursor-text="INJECT TEST"
                    className="w-full py-2.5 px-4 rounded bg-[#ff3b57]/20 hover:bg-[#ff3b57]/30 border border-[#ff3b57]/60 text-[#ff3b57] font-mono text-xs font-bold tracking-wider transition-all"
                  >
                    INJECT FABRICATED CITATION
                  </button>
                </div>
              )}

              {verificationGlitch && (
                <div className="py-6 flex flex-col items-center justify-center font-mono text-center">
                  <AlertTriangle className="w-10 h-10 text-[#ff3b57] animate-bounce mb-3" />
                  <span className="text-sm font-bold text-[#ff3b57] tracking-widest uppercase">
                    GLITCH DETECTED // CROSS-REFERENCING ARCHIVE
                  </span>
                </div>
              )}

              {rejectedCitation && (
                <div className="font-mono">
                  <div className="p-4 rounded border border-[#ff3b57]/60 bg-[#ff3b57]/10 mb-4">
                    <div className="flex items-center gap-2 text-[#ff3b57] font-bold text-xs mb-1">
                      <AlertTriangle className="w-4 h-4" />
                      <span>VERIFICATION REQUIRED // CITATION REJECTED</span>
                    </div>
                    <p className="text-[11px] text-white/80 leading-relaxed">
                      Paragraph 14B does not exist in authoritative Supreme Court reporters. Output discarded before presentation.
                    </p>
                  </div>

                  <div className="text-sm font-bold text-[#00f5a0] tracking-wide mb-1">
                    &ldquo;AI should know when it needs to be certain.&rdquo;
                  </div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest">
                    Zero tolerance for manufactured precedent
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-white/40">
              * Active semantic verification against official statutory gazettes.
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
}
