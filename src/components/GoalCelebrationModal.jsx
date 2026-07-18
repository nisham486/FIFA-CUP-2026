import React, { useEffect } from 'react';
import { Flame, Sparkles, Trophy, X, Download, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GoalCelebrationModal({ isOpen, onClose, goalCount }) {
  useEffect(() => {
    if (isOpen) {
      // Trigger Confetti Blast
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-950/90 backdrop-blur-2xl animate-fade-in">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-xl glass-card-gold p-8 rounded-3xl border-2 border-gold-victory shadow-glow-gold text-center space-y-6 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Goal Banner */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-victory to-red-500 text-obsidian-950 font-black text-xs uppercase tracking-widest shadow-glow-gold">
            <Flame className="w-4 h-4 animate-bounce" />
            <span>GOAL SCORED! GOAL #{2 + goalCount}</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            🇦🇷 ARGENTINA 2 - 1 BRAZIL 🇧🇷
          </h2>
          <p className="text-xs font-mono text-gold-victory font-bold">
            84TH MINUTE MATCH WINNER | MESSI ROCKET INTO TOP CORNER!
          </p>
        </div>

        {/* Holographic Celebration Poster Card */}
        <div className="p-6 bg-obsidian-950/90 rounded-2xl border border-gold-victory/50 space-y-3 relative">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>AI CELEBRATION POSTER</span>
            <span className="text-cyan-glow font-bold">GENERATED IN 0.4s</span>
          </div>

          <div className="h-40 rounded-xl bg-gradient-to-br from-cyan-glow/20 via-obsidian-900 to-gold-victory/20 border border-white/10 flex flex-col items-center justify-center p-4 space-y-2">
            <Trophy className="w-12 h-12 text-gold-victory animate-pulse" />
            <h4 className="font-display font-extrabold text-xl text-white">
              "THE GOLDEN STRIKE"
            </h4>
            <p className="text-[11px] text-slate-300 italic">
              ♪ "MetLife is screaming! The pulse of 82,500 fans lights up the sky!" ♪
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-gold-victory to-amber-500 text-obsidian-950 font-black text-xs uppercase tracking-wider shadow-glow-gold hover:scale-105 transition-transform"
          >
            CONTINUE MATCH EXPERIENCE
          </button>
        </div>

      </div>

    </div>
  );
}
