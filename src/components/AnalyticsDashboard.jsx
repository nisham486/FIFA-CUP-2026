import React from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Volume2, ShoppingBag } from 'lucide-react';

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <BarChart3 className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              TOURNAMENT TELEMETRY & ANALYTICS
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono">
                REAL-TIME STADIUM METRICS
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Live telemetry tracking gate ticket velocity, decibel records, concession revenue, and crowd sentiment.
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">TOTAL ATTENDANCE</span>
          <div className="text-2xl font-black font-mono text-cyan-glow">82,500</div>
          <p className="text-xs text-slate-300">100% Stadium Capacity</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">SCAN VELOCITY</span>
          <div className="text-2xl font-black font-mono text-emerald-400">1,240 / Min</div>
          <p className="text-xs text-slate-300">Gate Ticket Velocity</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">CONCESSION SPEED</span>
          <div className="text-2xl font-black font-mono text-gold-victory">1 Min 45 Sec</div>
          <p className="text-xs text-slate-300">Avg Food & Beverage Order</p>
        </div>

        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase">REVENUE TELEMETRY</span>
          <div className="text-2xl font-black font-mono text-neon-pink">$4.28M</div>
          <p className="text-xs text-slate-300">Match Day Merchandise & Food</p>
        </div>

      </div>

    </div>
  );
}
