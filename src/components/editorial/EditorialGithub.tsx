'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Star, GitFork } from 'lucide-react';
import ContributionSkyline from '@/components/ui/contribution-skyline';

interface RepoCard {
  name: string;
  desc: string;
  lang: string;
  stars: number;
  forks: number;
  url: string;
}

const FALLBACK_REPOS: RepoCard[] = [
  {
    name: 'Aegis-AI',
    desc: 'Autonomous multimodal cybersecurity triage and security incident resolution engine.',
    lang: 'Python / TypeScript',
    stars: 18,
    forks: 4,
    url: 'https://github.com/ABHISHEK-DBZ/Aegis-AI',
  },
  {
    name: 'Lexacore',
    desc: 'Local-first legal RAG pipeline with statutory citation verification and Qdrant integration.',
    lang: 'Python / FastAPI',
    stars: 12,
    forks: 2,
    url: 'https://github.com/ABHISHEK-DBZ',
  },
  {
    name: 'KhataCopilot',
    desc: 'Voice-driven double-entry accounting assistant with Hindi/Hinglish speech recognition.',
    lang: 'TypeScript / React',
    stars: 9,
    forks: 1,
    url: 'https://github.com/ABHISHEK-DBZ',
  },
  {
    name: 'Smart-Krishi-Sahayak',
    desc: 'Crop pathology diagnostic engine leveraging Vision Transformers and APMC telemetry.',
    lang: 'PyTorch / Python',
    stars: 14,
    forks: 3,
    url: 'https://github.com/ABHISHEK-DBZ',
  },
];

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  fork: boolean;
}

export default function EditorialGithub() {
  const [repos, setRepos] = useState<RepoCard[]>(FALLBACK_REPOS);
  const [sourceLabel, setSourceLabel] = useState<'CURATED SNAPSHOT' | 'LIVE GITHUB API'>('CURATED SNAPSHOT');
  const [skylineEndDate, setSkylineEndDate] = useState<string | null>(null);

  useEffect(() => {
    const dateTimer = window.setTimeout(() => {
      setSkylineEndDate(new Date().toISOString().slice(0, 10));
    }, 0);

    let cancelled = false;
    fetch('https://api.github.com/users/ABHISHEK-DBZ/repos?sort=pushed&per_page=8', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubApiRepo[] | null) => {
        if (cancelled || !Array.isArray(data)) return;
        const picked = data
          .filter((r) => !r.fork)
          .slice(0, 4)
          .map((r) => ({
            name: r.name,
            desc: r.description || 'Public engineering repository on GitHub.',
            lang: r.language || 'Source',
            stars: r.stargazers_count,
            forks: r.forks_count,
            url: r.html_url,
          }));
        if (picked.length >= 2) {
          setRepos(picked);
          setSourceLabel('LIVE GITHUB API');
        }
      })
      .catch(() => {
        // Keep curated fallback silently on network / rate-limit errors
      });

    return () => {
      cancelled = true;
      window.clearTimeout(dateTimer);
    };
  }, []);

  return (
    <section
      id="github"
      className="relative w-full bg-[#0B0B0B] text-[#F2F0EA] py-24 sm:py-32 px-6 sm:px-10 lg:px-14 border-t border-[#252522]"
    >
      {/* Header */}
      <div className="w-full flex flex-wrap items-center justify-between gap-4 border-b border-[#252522] pb-8 mb-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold tracking-widest text-[#C8FF3D]">
            07.5
          </span>
          <span className="w-8 h-[1px] bg-[#252522]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E]">
            SOURCE REPOSITORY
          </span>
        </div>

        <a
          href="https://github.com/ABHISHEK-DBZ"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-[#C8FF3D] hover:underline inline-flex items-center gap-1.5"
        >
          <span>github.com/ABHISHEK-DBZ</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Interactive 2D / 3D Contribution Skyline */}
      {skylineEndDate && (
        <div
          className="mb-10"
          style={
            {
              '--color-background': '#0E0E0C',
              '--color-foreground': '#F2F0EA',
              '--color-border': '#252522',
              '--color-muted-foreground': '#8E8E8E',
            } as React.CSSProperties
          }
        >
          <ContributionSkyline
            endDate={skylineEndDate}
            defaultView="3d"
            seed={42}
            palette={{
              dark: ['#1E2A0B', '#3E5B13', '#7FB819', '#C8FF3D'],
              light: ['#d9f99d', '#a3e635', '#65a30d', '#3f6212'],
            }}
            title={
              <span className="font-mono text-xs uppercase tracking-wider text-[#F2F0EA]">
                ACTIVITY SKYLINE <span className="text-[#8E8E8E]">{'//'} ILLUSTRATIVE SAMPLE PATTERN</span>
              </span>
            }
            className="rounded-none"
          />
        </div>
      )}

      {/* Repository Matrix */}
      <div className="bg-[#121210] border border-[#252522] p-6 sm:p-10 font-mono text-xs">
        {/* Terminal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252522] pb-4 mb-6 text-[#8E8E8E]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C8FF3D]" />
            <span className="text-[#F2F0EA]">abhishek@github: ~/repositories</span>
          </div>
          <span className="text-[#C8FF3D] text-[10px] tracking-wider">{sourceLabel}</span>
        </div>

        {/* Public Repository Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 bg-[#0B0B0B] border border-[#252522] hover:border-[#C8FF3D] transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[#8E8E8E] mb-2">
                  <span className="text-[#C8FF3D] font-semibold text-sm group-hover:underline">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#8E8E8E] group-hover:text-[#C8FF3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] duration-200" />
                </div>
                <p className="text-[#8E8E8E] group-hover:text-[#F2F0EA]/80 transition-colors leading-relaxed text-[11px] mb-5">
                  {repo.desc}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#252522] text-[10px] text-[#8E8E8E]">
                <span>{repo.lang}</span>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
