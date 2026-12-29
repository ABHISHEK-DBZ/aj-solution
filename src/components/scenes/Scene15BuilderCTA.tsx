'use client';

import React, { useState } from 'react';
import { Mail, ExternalLink, Copy, Check, Terminal, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { soundEngine } from '@/audio/soundEngine';

export default function Scene15BuilderCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('abhibro936@gmail.com');
    setCopied(true);
    soundEngine.playLogicPulse(880);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-32 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* The Convergence Manifest */}
        <div className="mb-20">
          <div className="glass-pill text-[#10b981] mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#10b981]" />
            <span>SYNTHESIS 15 // TOTAL CONVERGENCE</span>
          </div>

          <h2 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10.5rem] font-black tracking-tighter uppercase leading-none mb-6">
            <span className="gradient-silver">ABHISHEK</span> <br />
            <span className="gradient-cyber text-glow-cyan">JHA</span>
          </h2>

          <div className="font-mono text-base sm:text-2xl text-slate-300 font-bold tracking-widest uppercase mb-8 flex flex-wrap gap-x-4 gap-y-2">
            <span className="text-[#00f0ff]">AI BUILDER</span>
            <span className="text-white/20">•</span>
            <span className="text-[#10b981]">FOUNDER</span>
            <span className="text-white/20">•</span>
            <span className="text-white">SYSTEMS ARCHITECT</span>
          </div>

          <p className="font-mono text-xl sm:text-3xl text-slate-200 font-light max-w-3xl leading-relaxed">
            &ldquo;I build intelligent systems from the logic up.&rdquo;
          </p>
        </div>

        {/* Call to Action Final Enclave */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="mb-8">
            <span className="font-mono text-xs sm:text-sm text-[#00f0ff] uppercase tracking-widest block mb-3 font-semibold">
              HAVE SOMETHING WORTH BUILDING?
            </span>
            <h3 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-none">
              <span className="gradient-silver">LET&apos;S BUILD IT.</span>
            </h3>
          </div>

          <p className="font-mono text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed mb-10">
            Available for deep-tech collaborations, high-throughput AI architecture design,
            and impactful venture engineering.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10 font-mono text-xs">
            {/* Copy / Mail Button */}
            <div className="flex items-center gap-2">
              <a
                href="mailto:abhibro936@gmail.com"
                onClick={() => soundEngine.playCinematicTransition()}
                data-cursor="build"
                data-cursor-text="CONTACT"
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00e5ff] hover:bg-[#00f5a0] text-black font-bold tracking-wider transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>abhibro936@gmail.com</span>
              </a>

              <button
                onClick={handleCopyEmail}
                data-cursor="explore"
                aria-label="Copy email address"
                className="p-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 text-white transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#00f5a0]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/abhishek-jha-cse"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playLogicPulse(600)}
              data-cursor="enter"
              data-cursor-text="LINKEDIN"
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 text-white font-semibold tracking-wider transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-[#00e5ff]" />
              <span>LINKEDIN</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/40" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/ABHISHEK-DBZ"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playLogicPulse(650)}
              data-cursor="enter"
              data-cursor-text="GITHUB"
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 text-white font-semibold tracking-wider transition-all"
            >
              <GithubIcon className="w-4 h-4 text-white" />
              <span>GITHUB</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/40" />
            </a>
          </div>

          {/* Footer Metadata */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-white/40">
            <div>ORCID: 0009-0000-7724-1273</div>
            <div>NEW DELHI, INDIA // GLOBAL TIMEZONE AGNOSTIC</div>
            <div>&copy; {new Date().getFullYear()} ABHISHEK JHA. ALL SYSTEMS NOMINAL.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
