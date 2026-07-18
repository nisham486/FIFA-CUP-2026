import React from 'react';
import { Leaf, Recycle, Zap, Droplet, Wind, Sparkles } from 'lucide-react';

export default function SustainabilityHub() {
  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <Leaf className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              SUSTAINABILITY & ECO INTELLIGENCE
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono">
                NET-ZERO GOAL 2026
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              AI-driven resource optimization predicting food waste, solar output, water usage, and carbon offset.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">SOLAR POWER GENERATION</span>
          <div className="text-2xl font-black font-mono text-emerald-400">4,280 kWh</div>
          <p className="text-xs text-slate-300">Roof Canopy Photovoltaics</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">FOOD WASTE REDIRECTION</span>
          <div className="text-2xl font-black font-mono text-gold-victory">1,450 kg</div>
          <p className="text-xs text-slate-300">Donated to Local Food Banks</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">PLASTIC RECYCLING RATE</span>
          <div className="text-2xl font-black font-mono text-cyan-glow">94.8%</div>
          <p className="text-xs text-slate-300">Biodegradable Cups Only</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">CARBON FOOTPRINT SAVED</span>
          <div className="text-2xl font-black font-mono text-neon-green">-28.4 Tons</div>
          <p className="text-xs text-slate-300">Transit & HVAC Optimization</p>
        </div>

      </div>

      {/* AI Eco Recommendations */}
      <div className="glass-panel-glow p-6 rounded-3xl border border-emerald-500/40 space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
          <Sparkles className="w-4 h-4" />
          <span>AI ECO-OPTIMIZATION DECISION RECOMMENDATIONS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-obsidian-900/90 rounded-2xl border border-white/10 space-y-1">
            <span className="font-bold text-white">1. HVAC Energy Redistribution</span>
            <p className="text-slate-300">Dim concourse lighting by 12% in empty North Wing sections to conserve 450 kWh.</p>
          </div>
          <div className="p-4 bg-obsidian-900/90 rounded-2xl border border-white/10 space-y-1">
            <span className="font-bold text-white">2. Surplus Food Dispatch</span>
            <p className="text-slate-300">Transfer 320 unsold meals from Level 2 Concourse to refrigerated storage before 23:00.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
