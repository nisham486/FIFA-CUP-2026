import React, { useState } from 'react';
import { 
  Layers, 
  Users, 
  Coffee, 
  AlertTriangle, 
  Crosshair, 
  CheckCircle, 
  Sparkles, 
  Navigation, 
  ShieldCheck, 
  Car, 
  Utensils, 
  Bath, 
  HeartPulse,
  TrendingUp
} from 'lucide-react';

export default function DigitalTwinMap() {
  const [selectedLevel, setSelectedLevel] = useState('level1');
  const [filterCategory, setFilterCategory] = useState('all');
  const [activeNode, setActiveNode] = useState(null);

  const levels = [
    { id: 'level1', label: 'Level 1: Main Concourse' },
    { id: 'level2', label: 'Level 2: Upper Deck' },
    { id: 'vip', label: 'VIP Suites & Hospitality' },
    { id: 'parking', label: 'Ground Transit & Parking' }
  ];

  const twinNodes = [
    { id: 1, name: 'Gate 4 Entrance', type: 'queue', level: 'level1', status: 'chokepoint', waitMin: 14, count: '1,420 fans', x: 22, y: 30, advice: 'Redirecting 600 fans to Gate 6 (2 min wait)' },
    { id: 2, name: 'Gate 6 Entrance', type: 'queue', level: 'level1', status: 'normal', waitMin: 2, count: '380 fans', x: 78, y: 30, advice: 'Optimal flow rate' },
    { id: 3, name: 'Taco & Burger Zone A', type: 'food', level: 'level1', status: 'high', waitMin: 8, count: '240 queue', x: 35, y: 65, advice: 'Suggesting Green Veggie Grill B to fans' },
    { id: 4, name: 'Main Medical Station #1', type: 'medical', level: 'level1', status: 'normal', waitMin: 0, count: '2 medics ready', x: 50, y: 85, advice: 'Fully staffed & equipped' },
    { id: 5, name: 'VIP Skybox Entrance A', type: 'queue', level: 'vip', status: 'normal', waitMin: 1, count: '45 guests', x: 45, y: 25, advice: 'Smooth access' },
    { id: 6, name: 'Volunteer Dispatch Post 3', type: 'volunteer', level: 'level1', status: 'normal', waitMin: 0, count: '18 volunteers', x: 65, y: 70, advice: 'Assisting wheelchair fans' },
    { id: 7, name: 'Restroom Block West 104', type: 'washroom', level: 'level2', status: 'chokepoint', waitMin: 11, count: '95 queue', x: 28, y: 45, advice: 'Lighting dynamic LED path to Restroom Block East' },
    { id: 8, name: 'East Transit Metro Hub', type: 'parking', level: 'parking', status: 'high', waitMin: 5, count: '3,200 transit', x: 82, y: 80, advice: 'Shuttle bus frequency increased to 90s' }
  ];

  const filteredNodes = twinNodes.filter(n => n.level === selectedLevel && (filterCategory === 'all' || n.type === filterCategory));

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-cyan-glow/10 text-cyan-glow">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-white">
              STADIUM DIGITAL TWIN & REAL-TIME HEATMAP
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Autonomous 3D spatial simulation tracking crowd density, queue times, security zones, and volunteer dispatch.
          </p>
        </div>

        {/* Level Selector Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-obsidian-900/90 p-1.5 rounded-2xl border border-white/10">
          {levels.map(l => (
            <button
              key={l.id}
              onClick={() => setSelectedLevel(l.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedLevel === l.id
                  ? 'bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-bold shadow-glow-cyan'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map View & Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Interactive Stadium Blueprint */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-cyan-glow/20 relative min-h-[480px] flex flex-col justify-between overflow-hidden">
          
          {/* Blueprint Controls Bar */}
          <div className="flex items-center justify-between z-10 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                HEATMAP LIVE SYNC (120 FPS)
              </span>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-1">
              {[
                { id: 'all', label: 'All Zones' },
                { id: 'queue', label: 'Queues' },
                { id: 'food', label: 'Food & Drinks' },
                { id: 'medical', label: 'Medical' },
                { id: 'volunteer', label: 'Volunteers' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                    filterCategory === cat.id
                      ? 'bg-cyan-glow/20 border-cyan-glow text-cyan-glow font-bold'
                      : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive SVG / Canvas Blueprint Visualizer */}
          <div className="relative w-full h-[380px] rounded-2xl bg-obsidian-900/90 border border-white/10 overflow-hidden flex items-center justify-center">
            
            {/* Holographic Oval Stadium Outline */}
            <div className="absolute w-[80%] h-[75%] rounded-[100px] border-2 border-dashed border-cyan-glow/30 flex items-center justify-center bg-obsidian-950/60 shadow-inner">
              <div className="w-[50%] h-[55%] rounded-[40px] border border-emerald-500/40 bg-emerald-950/20 flex flex-col items-center justify-center text-center p-2">
                <span className="text-xs font-mono font-bold text-emerald-400">METLIFE PITCH</span>
                <span className="text-[10px] text-slate-400">ARG vs BRA</span>
              </div>
            </div>

            {/* Render Nodes */}
            {filteredNodes.map(node => {
              const isChoke = node.status === 'chokepoint';
              const isHigh = node.status === 'high';
              const isSelected = activeNode?.id === node.id;

              return (
                <div
                  key={node.id}
                  onClick={() => setActiveNode(node)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                >
                  {/* Ping Effect for Chokepoint */}
                  {isChoke && (
                    <span className="absolute -inset-2 rounded-full bg-red-500/40 animate-ping"></span>
                  )}
                  
                  {/* Node Marker */}
                  <div className={`relative px-3 py-1.5 rounded-xl border flex items-center gap-1.5 shadow-lg transition-transform group-hover:scale-110 ${
                    isSelected
                      ? 'bg-gold-victory text-obsidian-950 font-bold border-gold-victory shadow-glow-gold scale-110'
                      : isChoke
                      ? 'bg-red-950/90 border-red-500 text-red-400 shadow-glow-pink'
                      : isHigh
                      ? 'bg-amber-950/90 border-amber-500 text-amber-300'
                      : 'bg-obsidian-900/90 border-cyan-glow/40 text-cyan-glow'
                  }`}>
                    {isChoke ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-red-400 animate-bounce" />
                    ) : node.type === 'food' ? (
                      <Utensils className="w-3.5 h-3.5" />
                    ) : node.type === 'medical' ? (
                      <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Users className="w-3.5 h-3.5" />
                    )}
                    <span className="text-xs font-mono font-bold whitespace-nowrap">{node.name}</span>
                    <span className="text-[10px] font-mono px-1 rounded bg-black/40">
                      {node.waitMin}m
                    </span>
                  </div>

                </div>
              );
            })}

          </div>

          {/* Bottom Alert Ticker */}
          <div className="mt-4 p-3 rounded-2xl bg-red-950/30 border border-red-500/30 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-red-300">
              <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
              <span className="font-semibold">AI CHOKEPOINT DETECTED:</span>
              <span>Gate 4 entrance queuing exceeds 14 minutes. Autonomous redirect active.</span>
            </div>
            <button className="px-3 py-1 rounded-xl bg-red-500/20 text-red-400 border border-red-500/40 text-[11px] font-bold">
              Dispatch Volunteers
            </button>
          </div>

        </div>

        {/* Right 1 Col: Node Details & AI Recommendations Panel */}
        <div className="space-y-4">
          
          {/* Active Node Details Card */}
          {activeNode ? (
            <div className="glass-panel-glow p-5 rounded-3xl border border-cyan-glow/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-slate-400">ZONE INSPECTOR</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  activeNode.status === 'chokepoint' ? 'bg-red-500/20 text-red-400 border border-red-500' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500'
                }`}>
                  {activeNode.status}
                </span>
              </div>

              <div>
                <h3 className="font-display font-extrabold text-lg text-white">{activeNode.name}</h3>
                <p className="text-xs text-slate-300">Level: {activeNode.level.toUpperCase()}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-obsidian-900/80 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400 font-mono">ESTIMATED WAIT</span>
                  <div className="text-lg font-bold font-mono text-gold-victory">{activeNode.waitMin} Mins</div>
                </div>
                <div className="p-3 bg-obsidian-900/80 rounded-xl border border-white/10">
                  <span className="text-[10px] text-slate-400 font-mono">CURRENT TRAFFIC</span>
                  <div className="text-lg font-bold font-mono text-cyan-glow">{activeNode.count}</div>
                </div>
              </div>

              <div className="p-3 bg-cyan-glow/10 rounded-xl border border-cyan-glow/30">
                <div className="flex items-center gap-1.5 text-cyan-glow font-bold text-xs mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI ORCHESTRATION ADVICE</span>
                </div>
                <p className="text-xs text-slate-200">{activeNode.advice}</p>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-6 rounded-3xl border border-white/10 text-center text-slate-400 space-y-2">
              <Crosshair className="w-8 h-8 text-cyan-glow mx-auto animate-spin-slow" />
              <h4 className="font-display font-bold text-white text-sm">SELECT A ZONE MARKER</h4>
              <p className="text-xs">Click on any node on the blueprint to inspect real-time crowd metrics and AI routing.</p>
            </div>
          )}

          {/* Real-time Crowd Orchestration Telemetry */}
          <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-3">
            <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              CROWD DENSITY TELEMETRY
            </h4>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>North Concourse</span>
                  <span className="text-cyan-glow font-bold">42% (Optimal)</span>
                </div>
                <div className="w-full bg-obsidian-900 h-2 rounded-full overflow-hidden">
                  <div className="bg-cyan-glow h-full rounded-full" style={{ width: '42%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>South Concourse</span>
                  <span className="text-gold-victory font-bold">78% (Busy)</span>
                </div>
                <div className="w-full bg-obsidian-900 h-2 rounded-full overflow-hidden">
                  <div className="bg-gold-victory h-full rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>West Gate Plaza</span>
                  <span className="text-red-400 font-bold">92% (Chokepoint)</span>
                </div>
                <div className="w-full bg-obsidian-900 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full animate-pulse" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
