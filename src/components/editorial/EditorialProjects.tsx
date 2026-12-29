'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { X, ArrowUpRight, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { gsap } from '@/lib/gsap';

const WebGLNdviTerrain = dynamic(() => import('../three/WebGLNdviTerrain'), {
  ssr: false,
});

interface EditorialProjectsProps {
  externalSpecId?: string | null;
  onClearExternalSpec?: () => void;
}

interface ProjectSpec {
  id: string;
  plate: string;
  domain: string;
  title: string;
  tagline: string;
  summary: string;
  status: string;
  theme: 'dark' | 'light';
  metrics: { label: string; value: string; accent?: boolean }[];
  stack: string[];
  architecture: { stage: string; detail: string }[];
  decisions: string[];
  repoUrl?: string;
}

const PROJECT_SPECS: ProjectSpec[] = [
  {
    id: 'lexacore',
    plate: 'PLATE 01',
    domain: 'AI × LEGAL',
    title: 'LEXACORE',
    tagline: 'Precision Legal AI. Localized. Private. Absolute.',
    summary:
      'A privacy-first AI infrastructure for corporate legal departments and law firms. Executes local quantized LLMs on sovereign hardware, verifying citations against gazette records with zero manufactured precedents.',
    status: 'PRODUCTION TRIAL',
    theme: 'dark',
    metrics: [
      { label: 'RETRIEVAL', value: 'Hybrid Qdrant + BM25' },
      { label: 'LATENCY', value: '< 340ms Local TTFT', accent: true },
      { label: 'SOVEREIGNTY', value: 'Zero Cloud Exposure' },
      { label: 'PRECEDENT', value: '100% Verifiable', accent: true },
    ],
    stack: ['Python 3.12', 'FastAPI', 'Qdrant HNSW', 'BM25 Sparse', 'Local Quantized LLMs', 'OCR Layout Parse'],
    architecture: [
      { stage: '01 · INGESTION', detail: 'OCR & structural layout parsing preserves section numbering, schedules, and annexure boundaries.' },
      { stage: '02 · HYBRID INDEX', detail: 'Reciprocal-rank fusion combines dense 1536D semantic vectors with exact BM25 statutory term hits.' },
      { stage: '03 · CROSS-CHECK', detail: 'Every generated citation is checked deterministically against indexed gazette records before output.' },
      { stage: '04 · BRIEF OUTPUT', detail: 'Drafts defense briefs with inline source spans, confidence scores, and immutable SHA-256 provenance.' },
    ],
    decisions: [
      'Air-gapped inference removes client confidentiality leakage across third-party model APIs.',
      'Exact statutory token matching via BM25 prevents semantic drift between close legal sections.',
      'Deterministic citation gate refuses to emit ungrounded precedent strings.',
    ],
    repoUrl: 'https://github.com/ABHISHEK-DBZ',
  },
  {
    id: 'khatacopilot',
    plate: 'PLATE 02',
    domain: 'AI × COMMERCE',
    title: 'KHATACOPILOT',
    tagline: 'Voice-first bookkeeping for everyday commerce.',
    summary:
      'Real-time audio processing designed for tier-2/3 merchants. Ingests natural spoken audio in Hindi & Hinglish, extracts intent, parties, and currency amounts, and synchronizes immutable double-entry ledgers instantly.',
    status: 'PROTOTYPE / FIELD TEST',
    theme: 'light',
    metrics: [
      { label: 'ASR MODE', value: 'Hindi / Hinglish Local' },
      { label: 'LATENCY', value: '420ms Edge Pipeline', accent: true },
      { label: 'LEDGER', value: 'Immutable Double-Entry' },
      { label: 'STORAGE', value: 'Offline SQLite Local', accent: true },
    ],
    stack: ['Whisper Fine-Tuned', 'TypeScript', 'React', 'SQLite WAL', 'Entity Parser', 'Double-Entry Ledger'],
    architecture: [
      { stage: '01 · VOICE CAPTURE', detail: 'Noisy retail counter audio streamed locally through VAD and Hinglish-tuned Whisper decoding.' },
      { stage: '02 · ENTITY EXTRACT', detail: 'Structured parser isolates debtor/creditor party, INR amount, commodity, and settlement horizon.' },
      { stage: '03 · LEDGER COMMIT', detail: 'Balanced debit/credit pair written atomically to local SQLite with append-only audit hash.' },
      { stage: '04 · MERCHANT SYNC', detail: 'Instant balance readout and offline-first reconciliation whenever connectivity resumes.' },
    ],
    decisions: [
      'Local SQLite WAL guarantees zero data loss during intermittent shop-floor internet outages.',
      'Strict double-entry invariants prevent silent drift between receivables and inventory balances.',
      'Voice-first interaction removes typing friction for high-tempo kirana checkout queues.',
    ],
    repoUrl: 'https://github.com/ABHISHEK-DBZ',
  },
  {
    id: 'krishi',
    plate: 'PLATE 03',
    domain: 'AI × AGRICULTURE',
    title: 'SMART KRISHI SAHAYAK',
    tagline: 'Multimodal Agri-Intelligence & Crop Disease Diagnostic.',
    summary:
      'Synthesizes on-device Vision Transformer disease diagnostics from leaf imagery with satellite NDVI spectral indices and regional mandi pricing regression forecasts.',
    status: 'RESEARCH & FIELD BUILD',
    theme: 'dark',
    metrics: [
      { label: 'VISION BACKBONE', value: 'Fine-tuned ViT-B/16' },
      { label: 'PATHOLOGY SCORE', value: '97.4% mAP Score', accent: true },
      { label: 'SPECTRAL DATA', value: 'Sentinel-2 Ingestion' },
      { label: 'MARKET ADVISORY', value: 'APMC Real-time Regr', accent: true },
    ],
    stack: ['PyTorch', 'ViT-B/16', 'Sentinel-2 NDVI', 'Python', 'FastAPI', 'Regression Forecasting'],
    architecture: [
      { stage: '01 · LEAF CAPTURE', detail: 'Mobile leaf imagery passes through preprocessing and fine-tuned ViT-B/16 pathology classifier.' },
      { stage: '02 · SPECTRAL FUSION', detail: 'Sentinel-2 canopy bands calculate localized NDVI vigor and stress-zone heat maps.' },
      { stage: '03 · MICROCLIMATE', detail: 'Combines humidity, temperature, and 48h precipitation outlook to weight blight risk.' },
      { stage: '04 · MANDI ADVISORY', detail: 'Regional APMC time-series regression estimates short-horizon price delta for harvest timing.' },
    ],
    decisions: [
      'Fusing visual leaf pathology with canopy NDVI reduces false positives on early stress.',
      'Actionable treatment guidance paired with local mandi signals improves real farmer utility.',
    ],
    repoUrl: 'https://github.com/ABHISHEK-DBZ',
  },
];

const LEXACORE_TRACES = [
  {
    id: '65b',
    label: '§ 65B EVIDENCE',
    query: 'SECTION 65B ADMISSIBILITY VERIFICATION',
    confidence: 99.8,
    excerpt:
      '"Electronic records require affirmative certificate under § 65B(4) originating from lawful custody at date of production."',
    statute: 'INDIAN EVIDENCE ACT',
    authority: 'ANVAR P.V. v. P.K. BASHEER (2014)',
    hash: '9E4F...A18B',
    dense: 96,
    bm25: 99,
    rerank: 99,
  },
  {
    id: '103',
    label: '§ 103 BNS MAP',
    query: 'IPC → BNS STATUTORY CROSSWALK',
    confidence: 98.4,
    excerpt:
      '"Section 103(1) BNS maps legacy punishment provisions from § 302 IPC while introducing sub-clause (2) group-offense triggers."',
    statute: 'BHARATIYA NYAYA SANHITA',
    authority: 'GAZETTE NOTIFICATION S.O. 850(E)',
    hash: '4D2A...C701',
    dense: 92,
    bm25: 98,
    rerank: 97,
  },
  {
    id: 'indemnity',
    label: 'INDEMNITY CAP',
    query: 'MSA CLAUSE 14.2 LIABILITY EXPOSURE',
    confidence: 96.9,
    excerpt:
      '"Aggregate indemnity excludes consequential loss except where breach involves willful misconduct or statutory IP infringement."',
    statute: 'INDIAN CONTRACT ACT § 124',
    authority: 'GAJANAN MORESHWAR v. MORESHWAR MADAN',
    hash: 'B19C...7F44',
    dense: 95,
    bm25: 91,
    rerank: 96,
  },
];

const KHATA_TRACES = [
  {
    id: 'udhaar',
    label: 'DAL UDHAAR',
    transcript: '"Ramesh ko 450 rupe ki dal udhaar di, sham ko aake chukayega."',
    party: 'RAMESH',
    amount: '₹ 450.00',
    commodity: 'PULSES (DAL)',
    ledgerClass: 'RECEIVABLE',
    debit: 'ACCOUNTS REC',
    credit: 'INVENTORY',
    status: 'SETTLED',
    hash: '7C14...E902',
    latency: '420MS',
  },
  {
    id: 'cash',
    label: 'CASH SALE',
    transcript: '"Sunita ne 2 kilo cheeni aur ek tel ka dabba liya, 320 cash diya."',
    party: 'WALK-IN / SUNITA',
    amount: '₹ 320.00',
    commodity: 'SUGAR + OIL',
    ledgerClass: 'CASH SALE',
    debit: 'CASH IN HAND',
    credit: 'SALES REVENUE',
    status: 'POSTED',
    hash: 'A82E...11C4',
    latency: '390MS',
  },
  {
    id: 'supplier',
    label: 'SUPPLIER PAID',
    transcript: '"Sharma wholesale ko pichle hafte ke 2400 rupaye UPI bhej diye."',
    party: 'SHARMA WHOLESALE',
    amount: '₹ 2,400.00',
    commodity: 'SETTLEMENT',
    ledgerClass: 'PAYABLE',
    debit: 'ACCOUNTS PAY',
    credit: 'BANK / UPI',
    status: 'CLEARED',
    hash: '3F09...D52B',
    latency: '445MS',
  },
];

const KRISHI_SECTORS = [
  {
    id: '4a',
    label: 'WHEAT · 4A',
    geo: '20.5937° N, 78.9629° E',
    disease: 'YELLOW RUST DETECTED',
    latin: 'Puccinia striiformis // 97.4%',
    action: 'Action: Propiconazole 0.1%',
    temp: '28.4°C // 68% HUMIDITY',
    ndvi: '0.78',
    rain: 'Precipitation: 0mm (48h)',
    price: '₹ 2,420 / QUINTAL',
    trend: '+4.2%',
    advisory: 'Advisory: Liquidate 48h',
    points: '0,44 26,40 52,36 78,30 104,32 130,22 156,14',
    grid: [
      0.82, 0.79, 0.76, 0.62, 0.58, 0.74,
      0.85, 0.81, 0.72, 0.45, 0.42, 0.69,
      0.88, 0.84, 0.78, 0.54, 0.61, 0.77,
    ],
  },
  {
    id: '2b',
    label: 'SOYBEAN · 2B',
    geo: '19.7515° N, 75.7139° E',
    disease: 'NO ACTIVE PATHOLOGY',
    latin: 'Healthy canopy baseline // 98.1%',
    action: 'Action: Routine 7-day scan',
    temp: '26.1°C // 54% HUMIDITY',
    ndvi: '0.86',
    rain: 'Precipitation: 4mm (48h)',
    price: '₹ 4,680 / QUINTAL',
    trend: '+1.8%',
    advisory: 'Advisory: Hold for peak',
    points: '0,38 26,34 52,36 78,28 104,24 130,20 156,18',
    grid: [
      0.86, 0.88, 0.84, 0.82, 0.85, 0.89,
      0.89, 0.91, 0.87, 0.85, 0.88, 0.90,
      0.84, 0.86, 0.83, 0.81, 0.84, 0.87,
    ],
  },
  {
    id: 'nk',
    label: 'ONION · NASIK',
    geo: '19.9975° N, 73.7898° E',
    disease: 'EARLY BLIGHT WATCH',
    latin: 'Alternaria porri // 94.6%',
    action: 'Action: Copper oxychloride',
    temp: '30.2°C // 72% HUMIDITY',
    ndvi: '0.64',
    rain: 'Precipitation: 11mm (48h)',
    price: '₹ 2,140 / QUINTAL',
    trend: '+6.1%',
    advisory: 'Advisory: Stage 30% lot',
    points: '0,48 26,45 52,38 78,32 104,26 130,16 156,10',
    grid: [
      0.66, 0.62, 0.54, 0.48, 0.61, 0.68,
      0.69, 0.58, 0.39, 0.42, 0.56, 0.64,
      0.71, 0.65, 0.59, 0.62, 0.67, 0.72,
    ],
  },
];

export default function EditorialProjects({
  externalSpecId,
  onClearExternalSpec,
}: EditorialProjectsProps = {}) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeSpec, setActiveSpec] = useState<ProjectSpec | null>(null);
  const [lexaIdx, setLexaIdx] = useState(0);
  const [khataIdx, setKhataIdx] = useState(0);
  const [krishiIdx, setKrishiIdx] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLDivElement>(null);
  const titleLine2Ref = useRef<HTMLDivElement>(null);
  const titleLine3Ref = useRef<HTMLDivElement>(null);
  const plate1Ref = useRef<HTMLElement>(null);
  const plate2Ref = useRef<HTMLElement>(null);
  const plate3Ref = useRef<HTMLElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  const closeSpec = useCallback(() => setActiveSpec(null), []);

  const cycleSpec = useCallback((dir: 1 | -1) => {
    setActiveSpec((curr) => {
      if (!curr) return curr;
      const idx = PROJECT_SPECS.findIndex((p) => p.id === curr.id);
      const nextIdx = (idx + dir + PROJECT_SPECS.length) % PROJECT_SPECS.length;
      return PROJECT_SPECS[nextIdx];
    });
  }, []);

  // Open drawer when requested from Cmd+K palette
  useEffect(() => {
    if (!externalSpecId) return;
    const found = PROJECT_SPECS.find((p) => p.id === externalSpecId);
    const id = window.setTimeout(() => {
      if (found) setActiveSpec(found);
      onClearExternalSpec?.();
    }, 0);
    return () => window.clearTimeout(id);
  }, [externalSpecId, onClearExternalSpec]);

  // Keyboard Escape / Arrow cycling + body scroll lock while spec drawer is open
  useEffect(() => {
    if (!activeSpec) return;
    drawerCloseRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSpec();
      else if (e.key === 'ArrowRight') cycleSpec(1);
      else if (e.key === 'ArrowLeft') cycleSpec(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeSpec, closeSpec, cycleSpec]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (titleLine1Ref.current && titleLine2Ref.current && titleLine3Ref.current) {
        gsap.from([titleLine1Ref.current, titleLine2Ref.current, titleLine3Ref.current], {
          y: 20,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      }

      [plate1Ref.current, plate2Ref.current, plate3Ref.current].forEach((plate) => {
        if (!plate) return;
        gsap.from(plate, {
          y: 32,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: plate,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const lexa = LEXACORE_TRACES[lexaIdx];
  const khata = KHATA_TRACES[khataIdx];
  const krishi = KRISHI_SECTORS[krishiIdx];

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full bg-[#0B0B0B] text-[#F2F0EA] py-24 sm:py-36 px-6 sm:px-10 lg:px-14"
    >
      {/* Editorial Section Header */}
      <div className="w-full border-b border-[#22221F] pb-12 mb-16 sm:mb-24">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-sm font-semibold tracking-widest text-[#C8FF3D]">
            03
          </span>
          <span className="w-8 h-[1px] bg-[#22221F]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E]">
            SELECTED WORKS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h2 className="type-section-title uppercase font-semibold text-[#F2F0EA] leading-[0.94] text-balance">
              <div ref={titleLine1Ref}>THINGS</div>
              <div ref={titleLine2Ref}>I&apos;VE</div>
              <div ref={titleLine3Ref}>BUILT.</div>
            </h2>
          </div>

          <div className="lg:col-span-4 font-mono text-xs text-[#8E8E8E] flex flex-col gap-2 pb-2">
            <span className="text-[#F2F0EA] font-semibold uppercase">EXHIBITION MONOGRAPHS</span>
            <p className="leading-relaxed">
              Interactive architecture plates spanning private legal RAG, voice-driven accounting
              intelligence, and multimodal computer vision. Switch sample traces inside each plate
              or open the full spec drawer.
            </p>
          </div>
        </div>
      </div>

      {/* Vertical Project Plates */}
      <div className="flex flex-col gap-24 sm:gap-36">
        {/* ============================================================ */}
        {/* PLATE 01: LEXACORE (Flagship Legal AI) */}
        {/* ============================================================ */}
        <article
          ref={plate1Ref}
          onMouseEnter={() => setHoveredProject(1)}
          onMouseLeave={() => setHoveredProject(null)}
          className="group relative w-full bg-[#121210] border border-[#22221F] p-6 sm:p-10 lg:p-14 flex flex-col justify-between transition-colors duration-300 hover:border-[#8E8E8E]/70"
        >
          {/* Header Metadata Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#22221F] pb-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-mono text-xs text-[#C8FF3D] font-semibold tracking-widest">
                PLATE 01 / AI × LEGAL
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
              <span className="font-mono text-xs text-[#8E8E8E] uppercase tracking-wider">
                PRECISION STATUTORY INFRASTRUCTURE
              </span>
            </div>

            <button
              type="button"
              data-cursor="project"
              onClick={() => setActiveSpec(PROJECT_SPECS[0])}
              className="font-mono text-xs text-[#F2F0EA] border border-[#2A2A26] hover:border-[#C8FF3D] hover:text-[#C8FF3D] px-3.5 py-2 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>INSPECT SPEC</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Main Dossier Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center my-auto py-10">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <h3 className="type-project-title uppercase text-[#F2F0EA] font-semibold">
                LEXACORE
              </h3>

              <div className="flex flex-col gap-3 font-mono text-xs text-[#8E8E8E]">
                <p className="text-[#F2F0EA] font-semibold text-sm">
                  Precision Legal AI. Localized. Private. Absolute.
                </p>
                <p className="leading-relaxed">
                  A privacy-first AI infrastructure for corporate legal departments and law firms.
                  Executes local quantized LLMs on sovereign hardware, verifying citations against
                  gazette records with zero manufactured precedents.
                </p>
              </div>

              <div className="pt-6 border-t border-[#22221F] grid grid-cols-2 gap-4 font-mono text-[11px]">
                {PROJECT_SPECS[0].metrics.map((m) => (
                  <div key={m.label}>
                    <span className="text-[#8E8E8E] block text-[10px]">{m.label}</span>
                    <span className={m.accent ? 'text-[#C8FF3D] font-medium' : 'text-[#F2F0EA] font-medium'}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Verification Plate */}
            <div className="lg:col-span-8 bg-[#0B0B0B] border border-[#22221F] p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22221F] pb-4 mb-5">
                <span className="font-mono text-xs text-[#C8FF3D]">
                  FILE: STATUTE_VERIFIER_CORE.PY
                </span>
                <span className="font-mono text-[10px] text-[#8E8E8E] uppercase tabular-nums">
                  SAMPLE TRACE · SHA256: {lexa.hash}
                </span>
              </div>

              {/* Query Switcher Tabs */}
              <div role="tablist" aria-label="Sample statutory queries" className="flex flex-wrap gap-2 mb-5">
                {LEXACORE_TRACES.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={i === lexaIdx}
                    onClick={() => setLexaIdx(i)}
                    className={`font-mono text-[11px] px-3 py-1.5 border transition-colors cursor-pointer ${
                      i === lexaIdx
                        ? 'bg-[#C8FF3D] text-[#0B0B0B] border-[#C8FF3D] font-semibold'
                        : 'bg-[#141412] text-[#8E8E8E] border-[#252522] hover:text-[#F2F0EA] hover:border-[#8E8E8E]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-4 font-mono text-xs">
                <div className="p-4 bg-[#141412] border border-[#22221F] flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8E8E8E]">
                    <span>QUERY: {lexa.query}</span>
                    <span className="text-[#C8FF3D] tabular-nums">CONFIDENCE: {lexa.confidence}%</span>
                  </div>
                  <p className="text-[#F2F0EA] text-sm leading-relaxed p-3 bg-[#C8FF3D]/[0.06] border border-[#C8FF3D]/30">
                    {lexa.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[10px] text-[#8E8E8E] pt-2 border-t border-[#22221F]">
                    <span>STATUTE: {lexa.statute}</span>
                    <span>AUTHORITY: {lexa.authority}</span>
                  </div>
                </div>

                {/* Retrieval Score Breakdown Bars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: 'DENSE VECTOR', value: lexa.dense },
                    { label: 'BM25 STATUTE', value: lexa.bm25 },
                    { label: 'RERANK GATE', value: lexa.rerank },
                  ].map((bar) => (
                    <div key={bar.label} className="p-3 bg-[#141412] border border-[#22221F]">
                      <div className="flex items-center justify-between text-[10px] mb-2">
                        <span className="text-[#8E8E8E]">{bar.label}</span>
                        <span className="text-[#C8FF3D] tabular-nums font-semibold">{bar.value}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#252522] overflow-hidden">
                        <div
                          className="h-full bg-[#C8FF3D] transition-all duration-500 ease-out"
                          style={{ width: `${bar.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#22221F] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#8E8E8E]">
                <span>STATUS: {PROJECT_SPECS[0].status}</span>
                <span className="text-[#C8FF3D]">PRECEDENT GATE VERIFIED</span>
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#22221F] mt-4 overflow-hidden">
            <div
              className={`h-full bg-[#C8FF3D] transition-all duration-500 ease-out ${
                hoveredProject === 1 ? 'w-full' : 'w-0'
              }`}
            />
          </div>
        </article>

        {/* ============================================================ */}
        {/* PLATE 02: KHATACOPILOT (Voice-First Ledger Commerce) */}
        {/* ============================================================ */}
        <article
          ref={plate2Ref}
          onMouseEnter={() => setHoveredProject(2)}
          onMouseLeave={() => setHoveredProject(null)}
          className="group relative w-full bg-[#EAE8E1] text-[#0B0B0B] border border-[#0B0B0B]/15 p-6 sm:p-10 lg:p-14 flex flex-col justify-between transition-colors duration-300 hover:border-[#0B0B0B]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B0B0B]/15 pb-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-mono text-xs text-[#0B0B0B] font-semibold tracking-widest">
                PLATE 02 / AI × COMMERCE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B0B0B]" />
              <span className="font-mono text-xs text-[#52524C] uppercase tracking-wider">
                MULTILINGUAL VOICE ACCOUNTING ENGINE
              </span>
            </div>

            <button
              type="button"
              data-cursor="project"
              onClick={() => setActiveSpec(PROJECT_SPECS[1])}
              className="font-mono text-xs text-[#0B0B0B] border border-[#0B0B0B]/30 hover:bg-[#0B0B0B] hover:text-[#C8FF3D] px-3.5 py-2 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>INSPECT SPEC</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center my-auto py-10">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <h3 className="type-project-title uppercase text-[#0B0B0B] font-semibold">
                KHATA
                <br />
                COPILOT
              </h3>

              <div className="flex flex-col gap-3 font-mono text-xs text-[#52524C]">
                <p className="text-[#0B0B0B] font-semibold text-sm">
                  Voice-first bookkeeping for everyday commerce.
                </p>
                <p className="leading-relaxed text-[#0B0B0B]/80">
                  Real-time audio processing designed for tier-2/3 merchants. Ingests natural spoken
                  audio in Hindi &amp; Hinglish, extracts intent, parties, and currency amounts, and
                  synchronizes immutable double-entry ledgers instantly.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#0B0B0B]/15 font-mono text-[11px]">
                {['VOICE ASR', 'DOUBLE ENTRY', 'SQLITE LOCAL', 'INVENTORY', 'WHISPER-FINE'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-[#0B0B0B] text-[#F2F0EA] font-semibold tracking-wide"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Right Interactive Ledger Stream */}
            <div className="lg:col-span-8 bg-[#0B0B0B] text-[#F2F0EA] border border-[#0B0B0B] p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22221F] pb-4 mb-5 font-mono text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#C8FF3D]" />
                  <span className="text-[#C8FF3D] font-semibold">STREAM: ON-CHIP ASR</span>
                </div>
                <span className="text-[#8E8E8E] text-[10px]">SAMPLE UTTERANCE</span>
              </div>

              {/* Utterance Switcher Tabs */}
              <div role="tablist" aria-label="Sample voice utterances" className="flex flex-wrap gap-2 mb-5">
                {KHATA_TRACES.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={i === khataIdx}
                    onClick={() => setKhataIdx(i)}
                    className={`font-mono text-[11px] px-3 py-1.5 border transition-colors cursor-pointer ${
                      i === khataIdx
                        ? 'bg-[#C8FF3D] text-[#0B0B0B] border-[#C8FF3D] font-semibold'
                        : 'bg-[#141412] text-[#8E8E8E] border-[#252522] hover:text-[#F2F0EA] hover:border-[#8E8E8E]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-4 font-mono text-xs">
                <div className="p-4 bg-[#141412] border border-[#22221F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-[#8E8E8E] uppercase tracking-wider block mb-1">
                      AUDIO TRANSCRIPT (RAW HINGLISH)
                    </span>
                    <p className="text-base text-[#F2F0EA] font-medium leading-relaxed">
                      {khata.transcript}
                    </p>
                  </div>
                  {/* Geometric audio waveform indicator */}
                  <div className="flex items-end gap-1 h-8 shrink-0" aria-hidden="true">
                    {[42, 78, 56, 95, 68, 45, 86, 62].map((h, idx) => (
                      <span
                        key={idx}
                        className="w-1 bg-[#C8FF3D] transition-all duration-300"
                        style={{ height: `${Math.max(20, (h + khataIdx * 17) % 100)}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 bg-[#141412] border border-[#22221F]">
                    <span className="text-[9px] text-[#8E8E8E] block">PARTY</span>
                    <span className="text-[#C8FF3D] font-semibold text-xs mt-1 block">{khata.party}</span>
                  </div>
                  <div className="p-3 bg-[#141412] border border-[#22221F]">
                    <span className="text-[9px] text-[#8E8E8E] block">AMOUNT</span>
                    <span className="text-[#C8FF3D] font-semibold text-xs mt-1 block tabular-nums">{khata.amount}</span>
                  </div>
                  <div className="p-3 bg-[#141412] border border-[#22221F]">
                    <span className="text-[9px] text-[#8E8E8E] block">COMMODITY</span>
                    <span className="text-[#F2F0EA] font-semibold text-xs mt-1 block">{khata.commodity}</span>
                  </div>
                  <div className="p-3 bg-[#141412] border border-[#22221F]">
                    <span className="text-[9px] text-[#8E8E8E] block">LEDGER CLASS</span>
                    <span className="text-[#F2F0EA] font-semibold text-xs mt-1 block">{khata.ledgerClass}</span>
                  </div>
                </div>

                <div className="p-4 bg-[#141412] border border-[#22221F] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-[#8E8E8E] text-[10px] block">SQLITE DOUBLE-ENTRY</span>
                    <span className="text-[#F2F0EA] font-medium">
                      DR: {khata.debit} / CR: {khata.credit}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#C8FF3D] font-bold text-sm">{khata.status}</span>
                    <span className="text-[#8E8E8E] text-[10px] block tabular-nums">HASH: {khata.hash}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#22221F] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#8E8E8E]">
                <span className="tabular-nums">EDGE LATENCY: {khata.latency}</span>
                <span className="text-[#C8FF3D]">IMMUTABLE AUDIT LOG</span>
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#0B0B0B]/20 mt-4 overflow-hidden">
            <div
              className={`h-full bg-[#0B0B0B] transition-all duration-500 ease-out ${
                hoveredProject === 2 ? 'w-full' : 'w-0'
              }`}
            />
          </div>
        </article>

        {/* ============================================================ */}
        {/* PLATE 03: SMART KRISHI SAHAYAK (Multimodal Agri-Intelligence) */}
        {/* ============================================================ */}
        <article
          ref={plate3Ref}
          onMouseEnter={() => setHoveredProject(3)}
          onMouseLeave={() => setHoveredProject(null)}
          className="group relative w-full bg-[#141412] border border-[#22221F] p-6 sm:p-10 lg:p-14 flex flex-col justify-between transition-colors duration-300 hover:border-[#8E8E8E]/70"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#22221F] pb-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-mono text-xs text-[#C8FF3D] font-semibold tracking-widest">
                PLATE 03 / AI × AGRICULTURE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]" />
              <span className="font-mono text-xs text-[#8E8E8E] uppercase tracking-wider">
                COMPUTER VISION &amp; APMC MARKET TELEMETRY
              </span>
            </div>

            <button
              type="button"
              data-cursor="project"
              onClick={() => setActiveSpec(PROJECT_SPECS[2])}
              className="font-mono text-xs text-[#F2F0EA] border border-[#2A2A26] hover:border-[#C8FF3D] hover:text-[#C8FF3D] px-3.5 py-2 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>INSPECT SPEC</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center my-auto py-10">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <h3 className="type-project-title uppercase text-[#F2F0EA] font-semibold">
                SMART
                <br />
                KRISHI
                <br />
                SAHAYAK
              </h3>

              <div className="flex flex-col gap-3 font-mono text-xs text-[#8E8E8E]">
                <p className="text-[#F2F0EA] font-semibold text-sm">
                  Multimodal Agri-Intelligence &amp; Crop Disease Diagnostic.
                </p>
                <p className="leading-relaxed">
                  Synthesizes on-device Vision Transformer disease diagnostics from leaf imagery with
                  satellite NDVI spectral indices and regional mandi pricing regression forecasts.
                </p>
              </div>

              <div className="pt-6 border-t border-[#22221F] grid grid-cols-2 gap-4 font-mono text-[11px]">
                {PROJECT_SPECS[2].metrics.map((m) => (
                  <div key={m.label}>
                    <span className="text-[#8E8E8E] block text-[10px]">{m.label}</span>
                    <span className={m.accent ? 'text-[#C8FF3D] font-medium' : 'text-[#F2F0EA] font-medium'}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Cartographic Telemetry Plate */}
            <div className="lg:col-span-8 bg-[#0B0B0B] border border-[#22221F] p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22221F] pb-4 mb-5 font-mono text-xs">
                <span className="text-[#C8FF3D]">RADAR: SENTINEL-2 NDVI ORBIT PASS</span>
                <span className="text-[#8E8E8E] tabular-nums text-[10px]">
                  SAMPLE · {krishi.geo}
                </span>
              </div>

              {/* Sector Switcher Tabs */}
              <div role="tablist" aria-label="Sample crop sectors" className="flex flex-wrap gap-2 mb-5">
                {KRISHI_SECTORS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === krishiIdx}
                    onClick={() => setKrishiIdx(i)}
                    className={`font-mono text-[11px] px-3 py-1.5 border transition-colors cursor-pointer ${
                      i === krishiIdx
                        ? 'bg-[#C8FF3D] text-[#0B0B0B] border-[#C8FF3D] font-semibold'
                        : 'bg-[#141412] text-[#8E8E8E] border-[#252522] hover:text-[#F2F0EA] hover:border-[#8E8E8E]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Visual 3D NDVI Topography + Mandi Curve */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="p-4 bg-[#141412] border border-[#22221F] flex flex-col justify-between">
                  <WebGLNdviTerrain ndviGrid={krishi.grid} meanNdvi={krishi.ndvi} />
                </div>

                <div className="p-4 bg-[#141412] border border-[#22221F] flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8E8E] mb-2">
                    <span>APMC PRICE TREND (7D)</span>
                    <span className="text-[#C8FF3D] tabular-nums">{krishi.trend}</span>
                  </div>
                  <svg viewBox="0 0 156 56" className="w-full h-16 overflow-visible" aria-hidden="true">
                    <line x1="0" y1="28" x2="156" y2="28" stroke="#252522" strokeDasharray="2 3" />
                    <line x1="0" y1="48" x2="156" y2="48" stroke="#252522" />
                    <polyline
                      fill="none"
                      stroke="#C8FF3D"
                      strokeWidth="2"
                      points={krishi.points}
                    />
                  </svg>
                  <div className="flex items-center justify-between font-mono text-[11px] pt-2 border-t border-[#22221F]">
                    <span className="text-[#F2F0EA] font-semibold tabular-nums">{krishi.price}</span>
                    <span className="text-[#8E8E8E] text-[10px]">{krishi.advisory}</span>
                  </div>
                </div>
              </div>

              {/* Telemetry Triad */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3.5 bg-[#141412] border border-[#22221F]">
                  <span className="text-[10px] text-[#8E8E8E] block">PATHOLOGY</span>
                  <p className="text-xs font-semibold text-[#F2F0EA] mt-1">{krishi.disease}</p>
                  <p className="text-[#C8FF3D] text-[10px] mt-1">{krishi.latin}</p>
                </div>
                <div className="p-3.5 bg-[#141412] border border-[#22221F]">
                  <span className="text-[10px] text-[#8E8E8E] block">MICROCLIMATE</span>
                  <p className="text-xs font-semibold text-[#F2F0EA] mt-1 tabular-nums">{krishi.temp}</p>
                  <p className="text-[#8E8E8E] text-[10px] mt-1">{krishi.rain}</p>
                </div>
                <div className="p-3.5 bg-[#141412] border border-[#22221F]">
                  <span className="text-[10px] text-[#8E8E8E] block">RECOMMENDATION</span>
                  <p className="text-xs font-semibold text-[#C8FF3D] mt-1">{krishi.action}</p>
                  <p className="text-[#8E8E8E] text-[10px] mt-1">Sample field telemetry</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#22221F] mt-4 overflow-hidden">
            <div
              className={`h-full bg-[#C8FF3D] transition-all duration-500 ease-out ${
                hoveredProject === 3 ? 'w-full' : 'w-0'
              }`}
            />
          </div>
        </article>
      </div>

      {/* Specification Slide-Over Drawer */}
      {activeSpec && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-drawer-title"
        >
          <button
            type="button"
            aria-label="Close specification drawer"
            onClick={closeSpec}
            className="fixed inset-0 bg-[#0B0B0B]/80 backdrop-blur-sm cursor-pointer"
          />

          <div
            data-lenis-prevent
            className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-[#0F0F0D] border-l border-[#252522] p-6 sm:p-10 flex flex-col gap-8 text-[#F2F0EA]"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[#252522] pb-6">
              <div>
                <span className="font-mono text-[11px] text-[#C8FF3D] tracking-widest uppercase">
                  {activeSpec.plate} / {activeSpec.domain} · {activeSpec.status}
                </span>
                <h3
                  id="spec-drawer-title"
                  className="text-3xl sm:text-5xl font-semibold tracking-tight uppercase mt-2"
                >
                  {activeSpec.title}
                </h3>
              </div>

              <button
                ref={drawerCloseRef}
                type="button"
                onClick={closeSpec}
                aria-label="Close specification"
                className="p-2 border border-[#252522] hover:border-[#C8FF3D] hover:text-[#C8FF3D] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="type-body text-[#F2F0EA]/85 leading-relaxed">
              {activeSpec.summary}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 font-mono text-xs border-y border-[#252522] py-6">
              {activeSpec.metrics.map((m) => (
                <div key={m.label} className="p-3 bg-[#141412] border border-[#22221F]">
                  <span className="text-[10px] text-[#8E8E8E] block">{m.label}</span>
                  <span className={m.accent ? 'text-[#C8FF3D] font-semibold mt-1 block' : 'text-[#F2F0EA] font-semibold mt-1 block'}>
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Architecture Pipeline */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#C8FF3D] mb-4">
                SYSTEM ARCHITECTURE PIPELINE
              </h4>
              <div className="flex flex-col border-t border-[#252522]">
                {activeSpec.architecture.map((step) => (
                  <div key={step.stage} className="py-4 border-b border-[#252522] grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <span className="sm:col-span-4 font-mono text-xs font-semibold text-[#F2F0EA]">
                      {step.stage}
                    </span>
                    <p className="sm:col-span-8 font-mono text-xs text-[#8E8E8E] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Decisions */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#C8FF3D] mb-4">
                KEY ENGINEERING DECISIONS
              </h4>
              <ul className="flex flex-col gap-3 font-mono text-xs text-[#F2F0EA]/85">
                {activeSpec.decisions.map((d) => (
                  <li key={d} className="flex items-start gap-3 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF3D] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#8E8E8E] mb-3">
                CORE STACK
              </h4>
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                {activeSpec.stack.map((item) => (
                  <span key={item} className="px-2.5 py-1 bg-[#141412] border border-[#252522] text-[#F2F0EA]">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions + Prev/Next Monograph Navigation */}
            <div className="pt-6 border-t border-[#252522] flex flex-col gap-4 mt-auto">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => cycleSpec(-1)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#252522] hover:border-[#C8FF3D] text-[#F2F0EA] hover:text-[#C8FF3D] font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>PREV</span>
                </button>
                <span className="font-mono text-[10px] text-[#8E8E8E] tabular-nums">
                  {String(PROJECT_SPECS.findIndex((p) => p.id === activeSpec.id) + 1).padStart(2, '0')} / {String(PROJECT_SPECS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => cycleSpec(1)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#252522] hover:border-[#C8FF3D] text-[#F2F0EA] hover:text-[#C8FF3D] font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>NEXT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                {activeSpec.repoUrl && (
                  <a
                    href={activeSpec.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#C8FF3D] text-[#0B0B0B] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#F2F0EA] transition-colors"
                  >
                    <span>VIEW ON GITHUB</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeSpec}
                  className="font-mono text-xs text-[#8E8E8E] hover:text-[#F2F0EA] uppercase tracking-wider cursor-pointer"
                >
                  ESC TO CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
