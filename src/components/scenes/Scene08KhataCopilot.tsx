'use client';

import React, { useState } from 'react';
import { Mic, ArrowRight, Check, ShoppingBag, Database, TrendingUp, Volume2 } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';
import MotionCard from '@/components/ui/MotionCard';
import ScrambleText from '@/components/ui/ScrambleText';

const PIPELINE_FLOW = [
  'VOICE',
  'UNDERSTAND',
  'LEDGER',
  'INVENTORY',
  'DECISION',
  'AUTOMATION',
];

export default function Scene08KhataCopilot() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionProcessed, setTransactionProcessed] = useState(true);

  const simulateVoiceInput = () => {
    setIsProcessing(true);
    setTransactionProcessed(false);
    soundEngine.playLogicPulse(720);

    setTimeout(() => {
      setIsProcessing(false);
      setTransactionProcessed(true);
      soundEngine.playCinematicTransition();
    }, 1400);
  };

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-10">
          <div className="glass-pill text-[#10b981] mb-4">
            <ShoppingBag className="w-3.5 h-3.5 text-[#10b981]" />
            <span>VENTURE 02 // INDIC COMMERCE OPERATING SYSTEM</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-none mb-3">
                <span className="gradient-silver">KHATA</span>
                <span className="gradient-cyber text-glow-emerald">COPILOT</span>
              </h2>
              <p className="font-mono text-base sm:text-xl text-slate-300 tracking-wide">
                &ldquo;Voice-first offline bookkeeping for Kirana stores.&rdquo;
              </p>
            </div>
            <div className="glass-panel p-3.5 rounded-xl font-mono text-xs text-left lg:text-right">
              <div className="text-slate-400 text-[10px] uppercase">LATENCY PROFILE</div>
              <div className="text-white font-bold">&lt; 150MS ON-DEVICE INFERENCE</div>
            </div>
          </div>

          {/* Flow sequence */}
          <div className="glass-panel p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-300">
            {PIPELINE_FLOW.map((step, idx, arr) => (
              <React.Fragment key={step}>
                <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white font-semibold">
                  {step}
                </span>
                {idx < arr.length - 1 && <span className="text-[#10b981] font-bold">&rarr;</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Interactive Voice-to-Ledger Simulator & Intelligence HUD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Phone simulation column */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm rounded-[32px] border-2 border-white/20 bg-[#06101d]/90 p-5 shadow-[0_0_50px_rgba(0,245,160,0.15)] backdrop-blur-xl">
              {/* Phone top bar */}
              <div className="flex items-center justify-between font-mono text-[10px] text-white/40 mb-6">
                <span>18:30 IST</span>
                <span className="text-[#00f5a0]">OFFLINE MODE // ACTIVE</span>
              </div>

              {/* Voice utterance display */}
              <div className="p-4 rounded-xl border border-white/10 bg-black/50 mb-6">
                <div className="flex items-center gap-2 text-white/40 font-mono text-[10px] mb-2">
                  <Volume2 className="w-3.5 h-3.5 text-[#00f5a0]" />
                  <span>TRANSCRIBED AUDIO UTTERANCE</span>
                </div>
                <div className="text-lg font-bold text-white font-mono tracking-tight">
                  &ldquo;Ramesh se 500 rupaye liye.&rdquo;
                </div>
                <div className="text-[11px] text-white/50 font-mono mt-1">
                  (Received ₹500 from Ramesh)
                </div>
              </div>

              {/* Interactive trigger button */}
              <button
                onClick={simulateVoiceInput}
                disabled={isProcessing}
                data-cursor="explore"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00f5a0]/20 to-[#00e5ff]/20 hover:from-[#00f5a0]/30 hover:to-[#00e5ff]/30 border border-[#00f5a0]/50 text-white font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all mb-6"
              >
                <Mic className={`w-4 h-4 ${isProcessing ? 'text-[#ff3b57] animate-ping' : 'text-[#00f5a0]'}`} />
                <span>{isProcessing ? 'PROCESSING VOICE INFERENCE...' : 'RE-SIMULATE VOICE ENTRY'}</span>
              </button>

              {/* Simulated Ledger Receipt */}
              <div className="p-4 rounded-xl border border-[#00f5a0]/30 bg-[#00f5a0]/5 font-mono text-xs">
                <div className="flex items-center justify-between text-[#00f5a0] font-bold mb-2">
                  <span>LEDGER UPDATED</span>
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex justify-between py-1 text-white/60 text-[11px] border-b border-white/5">
                  <span>CUSTOMER:</span>
                  <span className="text-white">Ramesh Kumar</span>
                </div>
                <div className="flex justify-between py-1 text-white/60 text-[11px] border-b border-white/5">
                  <span>CREDIT AMOUNT:</span>
                  <span className="text-[#00f5a0] font-bold">+₹500.00</span>
                </div>
                <div className="flex justify-between py-1 text-white/60 text-[11px]">
                  <span>NEW BALANCE:</span>
                  <span className="text-white">₹1,240.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shop Intelligence & Downstream Automation */}
          <div className="lg:col-span-6 flex flex-col gap-4 font-mono text-xs">
            <MotionCard
              enableTilt={true}
              enableSpotlight={true}
              spotlightColor="rgba(0, 240, 255, 0.18)"
              className="p-6"
            >
              <div className="flex items-center gap-2 text-[#00f0ff] font-bold text-sm mb-2">
                <Database className="w-4 h-4" />
                <span>INVENTORY INTELLIGENCE</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px] mb-3">
                Correlates voice bookkeeping transactions with fast-moving stock. Detects when tea,
                oil, or pulses are running low before peak evening footfall.
              </p>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-white font-mono text-[11px]">
                PREDICTION: Mustard Oil 1L stock will deplete in 36 hours based on local buying velocity.
              </div>
            </MotionCard>

            <MotionCard
              enableTilt={true}
              enableSpotlight={true}
              spotlightColor="rgba(16, 185, 129, 0.18)"
              className="p-6"
            >
              <div className="flex items-center gap-2 text-[#10b981] font-bold text-sm mb-2">
                <TrendingUp className="w-4 h-4" />
                <span>AI RECOMMENDATION &amp; AUTOMATION</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px] mb-3">
                Automated WhatsApp reminder scheduled for Ramesh&apos;s remaining dues on the 1st of the month,
                formatted in conversational Hindi without merchant manual input.
              </p>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-white font-mono text-[11px]">
                ACTION: Drafted low-friction payment reminder dispatch ready for 1-tap confirmation.
              </div>
            </MotionCard>
          </div>
        </div>
      </div>
    </section>
  );
}
