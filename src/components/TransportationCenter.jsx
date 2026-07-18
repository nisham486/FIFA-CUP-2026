import React from 'react';
import { Bus, Car, Train, Clock, CheckCircle } from 'lucide-react';

export default function TransportationCenter() {
  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
            <Bus className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              TRANSPORTATION & SMART EXIT SEQUENCING
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono">
                SMART TRANSIT HUB
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Live metro train frequencies, autonomous shuttle dispatch, and smart exit queue sequencing.
            </p>
          </div>
        </div>
      </div>

      {/* Transit Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-cyan-glow font-bold text-sm">
            <Train className="w-4 h-4" />
            <span>METRO EXPRESS LINE 1</span>
          </div>
          <div className="text-xl font-black font-mono text-white">Next: 90 Secs</div>
          <p className="text-xs text-slate-300">East Gate Transit Hub • 45% Capacity</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-gold-victory font-bold text-sm">
            <Bus className="w-4 h-4" />
            <span>EXPRESS SHUTTLE BUSES</span>
          </div>
          <div className="text-xl font-black font-mono text-white">42 Active Buses</div>
          <p className="text-xs text-slate-300">Continuous Loop to NYC & NJ Terminals</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <Car className="w-4 h-4" />
            <span>PARKING LOT OCCUPANCY</span>
          </div>
          <div className="text-xl font-black font-mono text-white">Lot A: 92% Full</div>
          <p className="text-xs text-slate-300">Lot B & C: 48% Space Available</p>
        </div>

      </div>

    </div>
  );
}
