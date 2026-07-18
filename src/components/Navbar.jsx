import React, { useState } from 'react';
import { 
  Box, 
  Map, 
  Bot, 
  Camera, 
  Clock, 
  Volume2, 
  VolumeX, 
  Flame, 
  Heart, 
  ShieldAlert, 
  Leaf, 
  Navigation, 
  Bus, 
  BarChart3, 
  Accessibility, 
  Users, 
  Info,
  ChevronDown,
  Sparkles,
  Zap
} from 'lucide-react';
import { toggleStadiumAmbience, playGoalHorn } from '../utils/audioEngine';

export default function Navbar({ activeTab, setActiveTab, onTriggerGoal, goalCount }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSoundToggle = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    toggleStadiumAmbience(newState);
  };

  const mainTabs = [
    { id: 'stadium', label: '3D Stadium', icon: Box },
    { id: 'twin', label: 'Digital Twin', icon: Map },
    { id: 'ai-os', label: 'AI Operations OS', icon: Bot },
    { id: 'photobooth', label: 'AI Photobooth', icon: Camera, badge: 'NEW' },
    { id: 'time-capsule', label: 'Time Capsule', icon: Heart },
    { id: 'accessibility', label: 'Accessibility AI', icon: Accessibility }
  ];

  const allPages = [
    { id: 'stadium', label: '3D AI Stadium Experience', icon: Box, category: 'Main Stadium' },
    { id: 'twin', label: 'Live Digital Twin & Heatmaps', icon: Map, category: 'Main Stadium' },
    { id: 'ai-os', label: 'AI Operations & Multi-Agent OS', icon: Bot, category: 'AI Intelligence' },
    { id: 'photobooth', label: 'Interactive AI Fan Photobooth', icon: Camera, category: 'Fan Experience' },
    { id: 'time-capsule', label: 'AI Stadium Time Capsule', icon: Heart, category: 'Fan Experience' },
    { id: 'aura', label: 'Fan Aura & Badges Gamification', icon: Flame, category: 'Fan Experience' },
    { id: 'accessibility', label: 'Accessibility AI Suite (TTS & Visuals)', icon: Accessibility, category: 'Inclusion' },
    { id: 'navigation', label: 'Smart AI Route Navigation', icon: Navigation, category: 'Operations' },
    { id: 'volunteer', label: 'AI Volunteer Copilot Portal', icon: Users, category: 'Operations' },
    { id: 'sustainability', label: 'Sustainability & Eco Intelligence', icon: Leaf, category: 'Operations' },
    { id: 'transit', label: 'Transportation & Smart Exit', icon: Bus, category: 'Operations' },
    { id: 'emergency', label: 'Security & Medical Emergency Center', icon: ShieldAlert, category: 'Operations' },
    { id: 'analytics', label: 'Tournament Telemetry & Analytics', icon: BarChart3, category: 'Operations' },
    { id: 'about', label: 'Architecture & Hackathon Showcase', icon: Info, category: 'Platform' }
  ];

  return (
    <header className="sticky top-4 z-50 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="glass-panel rounded-2xl px-4 py-3 flex items-center justify-between shadow-vision-pro border border-cyan-glow/20 relative backdrop-blur-xl">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('stadium')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-glow via-blue-600 to-gold-victory flex items-center justify-center p-0.5 shadow-glow-cyan">
            <div className="w-full h-full bg-obsidian-950 rounded-[10px] flex items-center justify-center">
              <span className="text-xl">⚽</span>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-glow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-glow"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5">
                FIFA <span className="text-gradient-cyan">PULSE AI</span>
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-victory/20 text-gold-victory border border-gold-victory/40 uppercase tracking-wider">
                World Cup 2026
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              Emotionally Intelligent Stadium OS
            </p>
          </div>
        </div>

        {/* Center Main Nav Tabs (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-obsidian-900/60 p-1.5 rounded-xl border border-white/5">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-obsidian-950 bg-gradient-to-r from-cyan-glow to-cyan-accent font-bold shadow-glow-cyan'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-obsidian-950' : 'text-cyan-glow'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="px-1.5 py-0.2 text-[9px] font-extrabold bg-neon-pink text-white rounded-full animate-pulse">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Section: Match Telemetry & Goal Trigger */}
        <div className="flex items-center gap-2.5">
          
          {/* Live Score Ticker */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-obsidian-900/80 border border-white/10 text-xs">
            <span className="flex items-center gap-1 text-emerald-400 font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              LIVE 84'
            </span>
            <div className="flex items-center gap-1.5 text-white font-bold font-mono">
              <span className="text-cyan-glow">ARG</span>
              <span className="text-gold-victory font-extrabold">2 - 1</span>
              <span className="text-amber-400">BRA</span>
            </div>
          </div>

          {/* Goal Trigger Button */}
          <button
            onClick={() => {
              playGoalHorn();
              onTriggerGoal();
            }}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-gold-victory via-amber-500 to-red-600 text-obsidian-950 text-xs font-black tracking-wider uppercase flex items-center gap-1.5 shadow-glow-gold hover:scale-105 transition-all duration-200 active:scale-95"
            title="Simulate Real-Time Stadium Goal Celebration"
          >
            <Flame className="w-4 h-4 animate-bounce text-obsidian-950" />
            <span>Goal FX!</span>
            {goalCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-obsidian-950 text-gold-victory text-[10px] font-mono">
                +{goalCount}
              </span>
            )}
          </button>

          {/* Audio Toggle */}
          <button
            onClick={handleSoundToggle}
            className={`p-2 rounded-xl border transition-all ${
              soundEnabled
                ? 'bg-cyan-glow/20 border-cyan-glow text-cyan-glow shadow-glow-cyan'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
            }`}
            title={soundEnabled ? 'Disable Stadium Ambience' : 'Enable Stadium Ambience Sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* All Views Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1"
            >
              <span>Views</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-72 bg-obsidian-900/95 border border-cyan-glow/30 rounded-2xl p-2 shadow-2xl backdrop-blur-2xl z-50 max-h-96 overflow-y-auto"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400 px-3 py-1 border-b border-white/10 mb-1">
                  15 Stadium OS Modules
                </div>
                {allPages.map((page) => {
                  const Icon = page.icon;
                  const isCurrent = activeTab === page.id;
                  return (
                    <button
                      key={page.id}
                      onClick={() => {
                        setActiveTab(page.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                        isCurrent
                          ? 'bg-cyan-glow/20 text-cyan-glow font-bold border border-cyan-glow/30'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-cyan-glow" />
                        <span>{page.label}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono">{page.category}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
