import React, { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  Upload, 
  MessageSquare, 
  Film, 
  Flame, 
  TrendingUp, 
  Download, 
  Share2, 
  Smile, 
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TimeCapsule() {
  const [memories, setMemories] = useState([
    {
      id: 1,
      author: 'Carlos S. (Section 104)',
      type: 'photo',
      content: 'The entire stadium erupted when Messi took the free kick! 🇦🇷🔥',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60',
      timestamp: '84th Minute',
      likes: 342,
      emotion: 'EUPHORIC'
    },
    {
      id: 2,
      author: 'Elena M. (Section 218)',
      type: 'chant',
      content: '♪ "Oh Argentina, de mi corazón! MetLife is glowing cyan tonight!" ♪',
      timestamp: '72nd Minute',
      likes: 189,
      emotion: 'ECSTATIC'
    },
    {
      id: 3,
      author: 'Lucas P. (VIP Suite 12)',
      type: 'memory',
      content: 'Brought my 80-year-old grandfather to his first FIFA World Cup. Unforgettable moment!',
      timestamp: '45th Minute',
      likes: 512,
      emotion: 'EMOTIONAL'
    }
  ]);

  const [inputAuthor, setInputAuthor] = useState('');
  const [inputText, setInputText] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🔥');
  const [journalGenerated, setJournalGenerated] = useState(false);

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });

    const newMem = {
      id: Date.now(),
      author: inputAuthor || 'Anonymous Fan',
      type: 'memory',
      content: `${selectedEmoji} ${inputText}`,
      timestamp: "Live Now",
      likes: 1,
      emotion: 'EUPHORIC'
    };

    setMemories([newMem, ...memories]);
    setInputText('');
    setInputAuthor('');
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-neon-pink/10 text-neon-pink border border-neon-pink/30">
            <Heart className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              AI STADIUM TIME CAPSULE
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-neon-pink/20 text-neon-pink border border-neon-pink/40 font-mono">
                MATCH MEMORY ARCHIVE
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Generative AI distills crowd photos, cheers, and chants into a living digital memory of the match.
            </p>
          </div>
        </div>

        {/* Generate Journal Button */}
        <button
          onClick={() => setJournalGenerated(!journalGenerated)}
          className="px-4 py-2 rounded-2xl bg-gradient-to-r from-gold-victory to-amber-500 text-obsidian-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-glow-gold hover:scale-105 transition-transform"
        >
          <Film className="w-4 h-4" />
          <span>{journalGenerated ? 'HIDE MY FIFA STORY' : 'GENERATE MY FIFA STORY JOURNAL'}</span>
        </button>
      </div>

      {/* Generated "My FIFA Story" Journal Modal Banner */}
      {journalGenerated && (
        <div className="glass-card-gold p-6 rounded-3xl border border-gold-victory/60 space-y-4 shadow-2xl animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gold-victory font-mono text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>AI-GENERATED DIGITAL JOURNAL | MATCH SUMMARY</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">FIFA WORLD CUP 2026</span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-white">
            "THE NIGHT METLIFE STADIUM SPOKE GOLD"
          </h3>

          <p className="text-xs text-slate-200 leading-relaxed italic">
            "On July 18, 2026, 82,500 voices merged into a single pulse at MetLife Stadium. From the opening whistle under floodlights to the 84th-minute match winner, you were part of a 108 dB wave of pure euphoria."
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 bg-obsidian-950/80 rounded-2xl border border-gold-victory/30 text-center">
              <span className="text-[10px] text-slate-400 font-mono">PEAK DECIBEL</span>
              <div className="text-lg font-bold font-mono text-gold-victory">112.4 dB</div>
            </div>
            <div className="p-3 bg-obsidian-950/80 rounded-2xl border border-gold-victory/30 text-center">
              <span className="text-[10px] text-slate-400 font-mono">YOUR EMOTION</span>
              <div className="text-lg font-bold font-mono text-cyan-glow">EUPHORIC</div>
            </div>
            <div className="p-3 bg-obsidian-950/80 rounded-2xl border border-gold-victory/30 text-center">
              <span className="text-[10px] text-slate-400 font-mono">PHOTOS SAVED</span>
              <div className="text-lg font-bold font-mono text-emerald-400">14 SNAPSHOTS</div>
            </div>
            <div className="p-3 bg-obsidian-950/80 rounded-2xl border border-gold-victory/30 text-center">
              <span className="text-[10px] text-slate-400 font-mono">COLLECTIBLE ID</span>
              <div className="text-lg font-bold font-mono text-neon-pink">#ARG-8492</div>
            </div>
          </div>
        </div>
      )}

      {/* Heartbeat Timeline Graph */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-glow">
            <TrendingUp className="w-4 h-4" />
            <span>HEARTBEAT OF THE STADIUM (90 MINUTE EMOTION CURVE)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">LIVE SENSOR TELEMETRY</span>
        </div>

        {/* Emotion Timeline Graph Visualization */}
        <div className="w-full h-32 bg-obsidian-900/90 rounded-2xl border border-white/10 p-4 flex items-end justify-between gap-1 overflow-x-auto">
          {[
            { min: "0'", val: 40, label: "Kickoff" },
            { min: "15'", val: 55, label: "Attack" },
            { min: "30'", val: 45, label: "Tension" },
            { min: "45'", val: 78, label: "Goal 1" },
            { min: "60'", val: 60, label: "Save!" },
            { min: "75'", val: 82, label: "Equalizer" },
            { min: "84'", val: 100, label: "WINNER GOAL! 🔥" },
            { min: "90'", val: 92, label: "Whistle" }
          ].map((bar, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group cursor-pointer">
              <span className="text-[9px] font-mono text-cyan-glow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {bar.label}
              </span>
              <div 
                style={{ height: `${bar.val}%` }}
                className={`w-full max-w-[28px] rounded-t-lg transition-all duration-500 ${
                  bar.val === 100 
                    ? 'bg-gradient-to-t from-gold-victory to-red-500 shadow-glow-gold' 
                    : 'bg-gradient-to-t from-cyan-glow to-blue-600 shadow-glow-cyan'
                }`}
              />
              <span className="text-[10px] font-mono text-slate-400">{bar.min}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Memory Submission Form & Memory Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Memory Form */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <h3 className="font-display font-bold text-white text-sm flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-cyan-glow" />
            CONTRIBUTE TO TIME CAPSULE
          </h3>

          <form onSubmit={handleAddMemory} className="space-y-3">
            <div>
              <label className="text-[10px] font-mono text-slate-400 uppercase">Your Name & Seat Section</label>
              <input
                type="text"
                value={inputAuthor}
                onChange={(e) => setInputAuthor(e.target.value)}
                placeholder="e.g. Maria G. (Section 108)"
                className="w-full bg-obsidian-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-glow"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-slate-400 uppercase">Select Emotion Emoji</label>
              <div className="flex items-center gap-2 pt-1">
                {['🔥', '⚽', '🇦🇷', '🏆', '🎉', '❤️'].map(e => (
                  <button
                    key={e}
                    type="button"
                    onClick={() => setSelectedEmoji(e)}
                    className={`p-2 rounded-xl text-lg border transition-all ${
                      selectedEmoji === e ? 'bg-cyan-glow/20 border-cyan-glow scale-110' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-slate-400 uppercase">Your Memory / Chant / Moment</label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={3}
                placeholder="Write your match-day chant, photo memory, or reaction..."
                className="w-full bg-obsidian-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-glow"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-bold text-xs uppercase tracking-wider shadow-glow-cyan hover:scale-105 transition-transform"
            >
              SAVE TO MATCH TIME CAPSULE
            </button>
          </form>
        </div>

        {/* Public Memory Feed */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-display font-bold text-white text-sm flex items-center gap-2">
            <Heart className="w-4 h-4 text-neon-pink" />
            STADIUM FAN MEMORIES (LIVE FEED)
          </h3>

          <div className="space-y-4">
            {memories.map(m => (
              <div key={m.id} className="glass-panel p-4 rounded-2xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold font-display text-white">{m.author}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/30">
                      {m.emotion}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{m.timestamp}</span>
                </div>

                <p className="text-xs text-slate-200">{m.content}</p>

                {m.image && (
                  <div className="rounded-xl overflow-hidden max-h-48 border border-white/10">
                    <img src={m.image} alt="Stadium moment" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
