'use client';

import React, { useState, useEffect } from 'react';
import { Terminal, GitBranch, GitCommit, ExternalLink, Code, Activity } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import ContributionSkyline from '@/components/ui/contribution-skyline';
import { soundEngine } from '@/audio/soundEngine';
import MotionCard from '@/components/ui/MotionCard';
import ScrambleText from '@/components/ui/ScrambleText';

interface RepoData {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
}

export default function Scene14Github() {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Attempt fetching public repositories directly from official GitHub API
    fetch('https://api.github.com/users/ABHISHEK-DBZ/repos?sort=updated&per_page=6')
      .then((res) => {
        if (!res.ok) throw new Error('API Rate Limited');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data.slice(0, 6));
        }
      })
      .catch(() => {
        // Fallback directly to verified profile without fabricating false metrics
        setRepos([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12">
          <div className="glass-pill text-[#10b981] mb-4">
            <Terminal className="w-3.5 h-3.5 text-[#10b981]" />
            <span>OPEN SOURCE WORKSPACE // REPOSITORY NODES &amp; 3D SKYLINE</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none mb-6">
            <span className="gradient-silver">CODE &amp;</span> <br />
            <span className="gradient-cyber text-glow-cyan">CONTRIBUTIONS.</span>
          </h2>

          <div className="flex items-center gap-3 font-mono text-sm text-slate-300">
            <span>GITHUB IDENTIFIER:</span>
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white font-bold tracking-wider font-mono">
              ABHISHEK-DBZ
            </span>
          </div>
        </div>

        {/* Interactive Terminal Shell */}
        <MotionCard
          enableTilt={false}
          enableSpotlight={true}
          spotlightColor="rgba(0, 240, 255, 0.15)"
          className="p-6 font-mono text-xs mb-8 shadow-2xl"
        >
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff3b57]" />
              <span className="w-3 h-3 rounded-full bg-[#ffb703]" />
              <span className="w-3 h-3 rounded-full bg-[#10b981]" />
              <span className="ml-2 text-slate-400 text-[11px]">bash - system-builder@abhishek:~$</span>
            </div>
            <span className="text-[#10b981] text-[10px] font-semibold">GIT // CONNECTED</span>
          </div>

          {/* Simulated Command Execution */}
          <div className="space-y-2 text-slate-300">
            <div className="text-slate-400">
              <span className="text-[#00f0ff] font-bold">$</span> gh repo list ABHISHEK-DBZ --limit 6 --json name,stars,language
            </div>
            <div className="text-[#10b981] text-[11px]">
              Querying GitHub REST v3 API endpoint... OK
            </div>
            <div className="text-slate-400 pt-1">
              <span className="text-[#00f0ff] font-bold">$</span> skyline --orbit --render 3d --user ABHISHEK-DBZ
            </div>
            <div className="text-[#00f0ff] text-[11px]">
              Generating 3D isometric contribution topology wave... OK
            </div>
          </div>
        </MotionCard>

        {/* 3D GITHUB CONTRIBUTION SKYLINE COMPONENT */}
        <div className="mb-10">
          <ContributionSkyline
            defaultView="3d"
            palette="ocean"
            title={
              <span className="font-mono text-xs sm:text-sm tracking-wider text-white">
                <span className="text-[#00f0ff] font-bold">@ABHISHEK-DBZ</span> // ANNUAL CONTRIBUTION TOPOLOGY
              </span>
            }
            className="border-white/15 bg-black/75 backdrop-blur-xl shadow-2xl"
          />
        </div>

        {/* Public Repositories Grid or Direct Fallback */}
        {repos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playLogicPulse(640)}
                data-cursor="enter"
                className="block group"
              >
                <MotionCard
                  enableTilt={true}
                  enableSpotlight={true}
                  spotlightColor="rgba(0, 240, 255, 0.2)"
                  className="p-5 font-mono text-xs flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between text-slate-400 text-[11px] mb-2">
                      <span className="flex items-center gap-1">
                        <GitBranch className="w-3.5 h-3.5 text-[#00f0ff]" />
                        main
                      </span>
                      <span className="text-slate-300 font-semibold">{repo.language || 'Code'}</span>
                    </div>
                    <h3 className="font-bold text-white group-hover:text-[#00f0ff] transition-colors mb-2 text-sm">
                      <ScrambleText text={repo.name} triggerOnHover={true} />
                    </h3>
                    <p className="text-slate-300 text-[11px] leading-relaxed line-clamp-2">
                      {repo.description || 'Public engineering codebase repository.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
                    <span>STARS: {repo.stargazers_count}</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:text-white transition-colors" />
                  </div>
                </MotionCard>
              </a>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-xl border border-white/10 bg-black/40 text-center font-mono text-xs mb-8">
            <p className="text-white/60 mb-4">
              Explore open-source systems, AI agents, and experimental codebases directly on GitHub.
            </p>
          </div>
        )}

        {/* Direct GitHub Profile Link */}
        <div className="flex justify-start">
          <a
            href="https://github.com/ABHISHEK-DBZ"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playLogicPulse(750)}
            data-cursor="enter"
            data-cursor-text="GITHUB"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 text-white font-mono text-xs font-bold tracking-wider transition-all"
          >
            <GithubIcon className="w-4 h-4 text-[#00e5ff]" />
            <span>EXPLORE GITHUB: @ABHISHEK-DBZ</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/40" />
          </a>
        </div>
      </div>
    </section>
  );
}
