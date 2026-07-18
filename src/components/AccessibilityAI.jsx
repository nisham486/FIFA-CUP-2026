import React, { useState } from 'react';
import { 
  Accessibility, 
  Volume2, 
  Eye, 
  Sparkles, 
  Activity, 
  Globe, 
  Play, 
  Square,
  CheckCircle
} from 'lucide-react';
import { speakMatchNarration } from '../utils/audioEngine';

export default function AccessibilityAI() {
  const [isPlayingNarration, setIsPlayingNarration] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [narrativeText, setNarrativeText] = useState(
    "Messi picks up the ball 30 yards out. He shifts to his left foot, threads a exquisite pass to Lautaro Martinez inside the penalty box! Lautaro strikes with power... GOAL! Top left corner!"
  );

  const languages = [
    { code: 'en-US', label: 'English (US)' },
    { code: 'es-ES', label: 'Spanish (Español)' },
    { code: 'fr-FR', label: 'French (Français)' },
    { code: 'ar-SA', label: 'Arabic (العربية)' },
    { code: 'pt-BR', label: 'Portuguese (Brasil)' },
    { code: 'de-DE', label: 'German (Deutsch)' }
  ];

  const handlePlayTTS = () => {
    setIsPlayingNarration(true);
    speakMatchNarration(narrativeText, selectedLanguage);
    setTimeout(() => setIsPlayingNarration(false), 6000);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-300 border border-teal-500/30">
            <Accessibility className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              ACCESSIBILITY AI SUITE
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono">
                INCLUSIVE MATCH EXPERIENCE
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Live TTS audio narration for visually impaired fans & visual soundwave haptics for hearing-impaired fans.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Live TTS Audio Match Narration */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-white text-base flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-cyan-glow" />
              LIVE AUDIO MATCH NARRATION (TTS)
            </h3>
            <div className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-obsidian-900 border border-white/10 rounded-xl px-2 py-1 text-xs text-cyan-glow font-mono focus:outline-none"
              >
                {languages.map(l => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 bg-obsidian-900/90 rounded-2xl border border-white/10 text-xs text-slate-200 leading-relaxed font-mono">
            {narrativeText}
          </div>

          <button
            onClick={handlePlayTTS}
            className={`w-full py-3 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform ${
              isPlayingNarration
                ? 'bg-neon-pink text-white shadow-glow-pink animate-pulse'
                : 'bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 shadow-glow-cyan hover:scale-105'
            }`}
          >
            {isPlayingNarration ? (
              <>
                <Square className="w-4 h-4" />
                <span>NARRATING LIVE ACTION...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>SPEAK LIVE AUDIO NARRATION</span>
              </>
            )}
          </button>
        </div>

        {/* Right: Visual Haptics & Sign Language Avatar Visualizer */}
        <div className="glass-panel-glow p-6 rounded-3xl border border-teal-500/40 space-y-4">
          <h3 className="font-display font-bold text-white text-base flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-300" />
            HAPTIC SOUNDWAVE & SIGN-LANGUAGE AVATAR
          </h3>

          {/* Soundwave Animation */}
          <div className="p-4 bg-obsidian-950 rounded-2xl border border-teal-500/30 flex items-center justify-center gap-1.5 h-28">
            {[30, 60, 90, 40, 100, 75, 45, 85, 30, 95, 60, 40, 80, 50, 90].map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}%` }}
                className="w-2 rounded-full bg-gradient-to-t from-teal-400 to-cyan-glow animate-pulse"
              />
            ))}
          </div>

          <div className="p-4 bg-obsidian-900/90 rounded-2xl border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">SIGN-LANGUAGE AVATAR</span>
              <span className="text-emerald-400 font-bold">READY (ISL / ASL)</span>
            </div>
            <p className="text-xs text-slate-300">
              3D Holographic sign-language avatar renders ref decisions and commentator descriptions in real-time.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
