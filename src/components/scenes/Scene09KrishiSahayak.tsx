'use client';

import React, { useState } from 'react';
import { Sprout, CloudSun, Activity, Bug, DollarSign, FileText, Bell } from 'lucide-react';
import { soundEngine } from '@/audio/soundEngine';

const KRISHI_LAYERS = [
  { id: 'weather', name: 'WEATHER', icon: CloudSun, status: '28°C / HUMIDITY 64% / RAIN ETA +4H' },
  { id: 'health', name: 'CROP HEALTH', icon: Activity, status: 'NDVI INDEX 0.74 (VIGOROUS VEGETATION)' },
  { id: 'disease', name: 'DISEASE DETECTION', icon: Bug, status: 'EARLY YELLOW RUST RISK: LOW' },
  { id: 'market', name: 'MARKET PRICES', icon: DollarSign, status: 'WHEAT MANDI: ₹2,275/QUINTAL (↑ 3.2%)' },
  { id: 'schemes', name: 'GOV SCHEMES', icon: FileText, status: 'PM-KISAN SAMMAN NIDHI ELIGIBLE' },
  { id: 'alerts', name: 'ALERTS', icon: Bell, status: 'IRRIGATION SCHEDULE OPTIMAL AT 05:00 IST' },
];

export default function Scene09KrishiSahayak() {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 select-none">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 font-mono text-xs text-[#ffb703] tracking-widest uppercase mb-4">
            <Sprout className="w-4 h-4" />
            <span>VENTURE 03 // APPLIED AGRONOMIC INTELLIGENCE</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white uppercase leading-none mb-3">
            SMART KRISHI <br />
            <span className="text-[#00e5ff]">SAHAYAK</span>
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 font-mono text-lg sm:text-xl text-white/80">
            <span className="text-[#00f5a0]">&ldquo;AI FOR REAL-WORLD PROBLEMS.&rdquo;</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-sm text-white/40 uppercase tracking-widest">
              Multispectral Satellite Telemetry
            </span>
          </div>
        </div>

        {/* Data Layers Interactive HUD */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {KRISHI_LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            const isSelected = activeLayer === idx;
            return (
              <button
                key={layer.id}
                onClick={() => {
                  setActiveLayer(idx);
                  soundEngine.playLogicPulse(480 + idx * 45);
                }}
                onMouseEnter={() => soundEngine.playHoverBlip()}
                data-cursor="explore"
                className={`p-4 rounded-xl border transition-all duration-300 text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#00e5ff] bg-[#00e5ff]/15 shadow-[0_0_25px_rgba(0,229,255,0.2)] -translate-y-1'
                    : 'border-white/10 bg-black/40 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-[#00e5ff]' : 'text-white/40'}`} />
                  <span className="font-mono text-[9px] text-white/30">0{idx + 1}</span>
                </div>
                <div className="font-mono text-xs font-bold text-white tracking-wider">
                  {layer.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Layer Readout Box */}
        <div className="p-6 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md font-mono">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f5a0] animate-pulse" />
              <span className="text-white font-bold text-sm tracking-wider uppercase">
                ACTIVE SENSOR LAYER: {KRISHI_LAYERS[activeLayer].name}
              </span>
            </div>
            <span className="text-white/40 text-xs">RESOLUTION: 10M MULTISPECTRAL BAND</span>
          </div>

          <div className="p-4 rounded-lg border border-white/10 bg-white/5 text-white/90 text-sm font-semibold mb-4">
            {KRISHI_LAYERS[activeLayer].status}
          </div>

          <p className="text-xs text-white/60 leading-relaxed">
            Bridging state-of-the-art spatial computer vision and agronomical disease classification directly
            to Indian farmers via lightweight mobile web interfaces and WhatsApp notifications.
          </p>
        </div>
      </div>
    </section>
  );
}
