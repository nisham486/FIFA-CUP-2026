import React, { useState } from 'react';
import { 
  Flame, 
  Award, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  Zap 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FanAura() {
  const [cheerScore, setCheerScore] = useState(104);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const quizQuestions = [
    {
      id: 1,
      question: "Which three nations are joint hosts for FIFA World Cup 2026?",
      options: ["USA, Mexico, Canada", "Brazil, Argentina, Uruguay", "Spain, Portugal, Morocco", "USA, UK, France"],
      correct: 0
    },
    {
      id: 2,
      question: "How many teams will compete in FIFA World Cup 2026?",
      options: ["32 Teams", "48 Teams", "64 Teams", "40 Teams"],
      correct: 1
    }
  ];

  const handleCheerClick = () => {
    const newScore = Math.min(125, cheerScore + Math.floor(Math.random() * 4 + 2));
    setCheerScore(newScore);
    confetti({ particleCount: 30, spread: 40, origin: { y: 0.8 } });
  };

  const handleAnswerSelect = (qId, optionIdx) => {
    const isCorrect = quizQuestions.find(q => q.id === qId).correct === optionIdx;
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIdx });
    if (isCorrect) {
      setQuizScore(prev => prev + 50);
      confetti({ particleCount: 40, spread: 50 });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gold-victory/10 text-gold-victory border border-gold-victory/30">
            <Flame className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              FAN AURA & GAMIFICATION SYSTEM
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-gold-victory/20 text-gold-victory border border-gold-victory/40 font-mono">
                RANK: FIFA ICON (LEVEL 8)
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Earn evolving digital badges, cheer decibel points, and unlock 3D stadium avatars.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Cheering Decibel Challenge */}
        <div className="glass-panel p-6 rounded-3xl border border-gold-victory/30 space-y-4 text-center">
          <span className="text-[10px] font-mono uppercase text-gold-victory">MINIGAME</span>
          <h3 className="font-display font-black text-xl text-white">CHEERING DECIBEL CHALLENGE</h3>

          <div className="p-6 bg-obsidian-950 rounded-2xl border border-gold-victory/40 space-y-2">
            <Volume2 className="w-10 h-10 text-gold-victory mx-auto animate-pulse" />
            <div className="text-3xl font-black font-mono text-gold-victory">{cheerScore} dB</div>
            <p className="text-xs text-slate-400">PEAK FAN LOUDNESS</p>
          </div>

          <button
            onClick={handleCheerClick}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-gold-victory via-amber-500 to-red-500 text-obsidian-950 font-black text-xs uppercase tracking-wider shadow-glow-gold hover:scale-105 transition-transform"
          >
            CHEER LOUDER! (+2 dB)
          </button>
        </div>

        {/* Center: FIFA Match Trivia Quiz */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-white text-base flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-cyan-glow" />
              FIFA 2026 TRIVIA QUIZ
            </h3>
            <span className="text-xs font-mono text-gold-victory font-bold">SCORE: {quizScore} XP</span>
          </div>

          <div className="space-y-4">
            {quizQuestions.map(q => (
              <div key={q.id} className="p-4 bg-obsidian-900/90 rounded-2xl border border-white/10 space-y-3">
                <p className="text-xs font-bold text-white">{q.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const isSelected = selectedAnswers[q.id] === idx;
                    const isCorrect = q.correct === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswerSelect(q.id, idx)}
                        className={`p-2.5 rounded-xl text-xs text-left border font-semibold transition-all ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                              : 'bg-red-500/20 border-red-500 text-red-400'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
