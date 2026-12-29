'use client';

import React from 'react';
import { Users2, Globe2, Share2, Sparkles } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

export default function Scene12Community() {
  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 font-mono text-xs text-[#00f5a0] tracking-widest uppercase mb-4">
            <Users2 className="w-4 h-4" />
            <span>ECOSYSTEM // HUMAN RECEPTORS &amp; COLLABORATION</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white uppercase leading-none mb-6">
            BUILDING IS NOT <br />
            <span className="text-[#00e5ff]">A SOLO SPORT.</span>
          </h2>

          <p className="font-mono text-base sm:text-xl text-white/70 max-w-2xl leading-relaxed">
            Engineering breakthroughs scale when shared with curious builders, students,
            and open-source collaborators.
          </p>
        </div>

        {/* Community Highlight Card */}
        <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl relative overflow-hidden mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#00f5a0] font-bold mb-2">
                <Globe2 className="w-4 h-4" />
                <span>OFFICIAL ROLE // DEVELOPER ECOSYSTEMS</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black font-mono text-white uppercase tracking-tight">
                GOOGLE STUDENT AMBASSADOR
              </h3>
            </div>
            <div className="px-4 py-2 rounded-lg border border-[#00e5ff]/40 bg-[#00e5ff]/10 font-mono text-xs text-[#00e5ff] font-bold">
              PEER LEADER // TECH EVANGELISM
            </div>
          </div>

          <p className="text-sm font-mono text-white/70 leading-relaxed max-w-3xl mb-8">
            Serving as a conduit between premier tech developer ecosystems and collegiate engineering
            communities. Facilitating developer workshops, hackathons, and structured labs in cloud computing,
            modern AI models, and software engineering.
          </p>

          {/* Network Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <span className="text-white/40 block mb-1">FOCUS</span>
              <span className="text-white font-bold text-sm">Developer Tools &amp; Cloud</span>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <span className="text-white/40 block mb-1">INITIATIVE</span>
              <span className="text-[#00e5ff] font-bold text-sm">Hands-on AI Workshops</span>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <span className="text-white/40 block mb-1">COMMUNITY</span>
              <span className="text-[#00f5a0] font-bold text-sm">Peer Mentorship &amp; Guidance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
