import React from 'react';
import { Info, Sparkles, Cpu, Layers, ShieldCheck, Trophy, Terminal, Code2 } from 'lucide-react';

export default function AboutPlatform() {
  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel-glow p-8 rounded-3xl border border-cyan-glow/40 space-y-4 text-center">
        <span className="px-3 py-1 rounded-full bg-gold-victory/20 text-gold-victory border border-gold-victory/40 text-xs font-mono font-bold uppercase tracking-widest">
          AWARD-WINNING HACKATHON PROJECT
        </span>

        <h2 className="font-display font-black text-3xl md:text-4xl text-white">
          FIFA PULSE AI – THE FUTURE OF STADIUM OPERATIONS
        </h2>

        <p className="max-w-3xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed">
          FIFA Pulse AI is the world's first emotionally intelligent stadium operating system created for the FIFA World Cup 2026. Powered by Google Gemini, WebGL 3D graphics, Vision AI, and spatial glassmorphism, it transforms physical venues into living digital ecosystems.
        </p>
      </div>

      {/* Architectural Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
          <div className="p-3 bg-cyan-glow/10 rounded-2xl text-cyan-glow w-fit">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-white text-base">GENAI MULTI-AGENT OS</h3>
          <p className="text-xs text-slate-400">
            12 specialized AI agents running on Google Gemini 1.5 Pro, Vertex AI, and Speech-to-Text to orchestrate crowd flow, medical emergencies, volunteer tasks, and fan celebrations.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
          <div className="p-3 bg-gold-victory/10 rounded-2xl text-gold-victory w-fit">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-white text-base">3D SPATIAL DIGITAL TWIN</h3>
          <p className="text-xs text-slate-400">
            Real-time WebGL Three.js interactive 3D stadium with rotatable pitch, crowd seating rings, flying security drones, floodlights, dynamic weather, and live queue heatmaps.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
          <div className="p-3 bg-neon-pink/10 rounded-2xl text-neon-pink w-fit">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-white text-base">EMOTION & TIME CAPSULE</h3>
          <p className="text-xs text-slate-400">
            Live emotion engine that triggers synchronized stadium LED pulses, custom chants, AI photobooth collectible cards, and "My FIFA Story" match journals.
          </p>
        </div>

      </div>

    </div>
  );
}
