import React from 'react';
import { ShieldAlert, HeartPulse, Radio, Camera, CheckCircle } from 'lucide-react';

export default function EmergencyCenter() {
  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-red-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/30">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              SECURITY & MEDICAL EMERGENCY CENTER
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono">
                CODE GREEN (LOW RISK)
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Perimeter security surveillance, autonomous drone scans, and instant medical dispatch.
            </p>
          </div>
        </div>
      </div>

      {/* Grid Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>AI DRONE PATROL</span>
          </div>
          <div className="text-2xl font-black font-mono text-white">4 Drones Active</div>
          <p className="text-xs text-slate-300">0 Perimeter Anomalies Detected</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <HeartPulse className="w-4 h-4 text-emerald-400" />
            <span>MEDICAL DISPATCH ETA</span>
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400">1 Min 20 Sec</div>
          <p className="text-xs text-slate-300">8 Medics On Standby</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-cyan-glow font-bold text-sm">
            <Camera className="w-4 h-4" />
            <span>FACIAL SURVEILLANCE</span>
          </div>
          <div className="text-2xl font-black font-mono text-cyan-glow">PRIVACY SHIELD ON</div>
          <p className="text-xs text-slate-300">100% Anonymized Crowd Heatmaps</p>
        </div>

      </div>

    </div>
  );
}
