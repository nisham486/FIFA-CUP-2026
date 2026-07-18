import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  ShieldAlert, 
  HeartPulse, 
  Navigation, 
  Users, 
  Bus, 
  Accessibility, 
  Leaf, 
  BarChart3, 
  PartyPopper, 
  Heart,
  MessageSquare,
  Zap
} from 'lucide-react';

export default function AIAssistantConsole() {
  const agents = [
    { id: 'ops', name: 'Operations Intelligence', icon: Bot, role: 'Venue Master AI', color: 'text-cyan-glow' },
    { id: 'fan', name: 'Fan Assistant', icon: Sparkles, role: 'Fan Experience & Perks', color: 'text-gold-victory' },
    { id: 'nav', name: 'Navigation Assistant', icon: Navigation, role: 'Route & Crowd Flow', color: 'text-emerald-400' },
    { id: 'sec', name: 'Security Assistant', icon: ShieldAlert, role: 'Surveillance & Drones', color: 'text-red-400' },
    { id: 'med', name: 'Medical Assistant', icon: HeartPulse, role: 'Emergency Response', color: 'text-pink-400' },
    { id: 'vol', name: 'Volunteer Copilot', icon: Users, role: 'Staff Task Dispatch', color: 'text-purple-400' },
    { id: 'transit', name: 'Transportation Assistant', icon: Bus, role: 'Metro & Shuttles', color: 'text-blue-400' },
    { id: 'access', name: 'Accessibility Assistant', icon: Accessibility, role: 'Inclusive AI Narration', color: 'text-teal-300' },
    { id: 'green', name: 'Sustainability Assistant', icon: Leaf, role: 'Eco & Waste Optimization', color: 'text-emerald-500' },
    { id: 'analytics', name: 'Tournament Analytics', icon: BarChart3, role: 'Telemetry & Decibels', color: 'text-amber-400' },
    { id: 'party', name: 'Celebration Assistant', icon: PartyPopper, role: 'Goal FX & Chants', color: 'text-neon-pink' },
    { id: 'memory', name: 'Memory Generator', icon: Heart, role: 'Time Capsule Highlights', color: 'text-red-500' }
  ];

  const [activeAgent, setActiveAgent] = useState('ops');
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      agentId: 'ops',
      text: "Hello Stadium Command! I am your Operations Intelligence AI. Ask me anything about crowd choke points, medical alerts, food shortages, or simply type 'What should I worry about?'.",
      timestamp: '22:42:01'
    }
  ]);

  const quickPrompts = [
    "What should I worry about right now?",
    "Show vegetarian food stalls with lowest queue",
    "Where is the nearest medical team?",
    "How to clear Gate 4 bottleneck?",
    "Generate custom Argentina victory chant"
  ];

  const handleSend = (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    // Generate intelligent AI response based on prompt
    setTimeout(() => {
      let responseText = "";
      const lower = text.toLowerCase();

      if (lower.includes('worry') || lower.includes('alert')) {
        responseText = "⚠️ **Predictive Operational Insights**:\n1. **Gate 4 Bottleneck**: Gate 4 entrance wait time is 14 minutes due to security scanner slowdown. AI has dispatched 5 volunteers and lit LED arrows redirecting to Gate 6.\n2. **Taco Stand Stock**: Taco Zone A will run out of tortillas in 18 minutes. Automated restocking drone initialized.\n3. **Post-Match Metro Surge**: 34,000 fans expected at East Metro Station in 20 minutes. Express trains frequency boosted by 150%.";
      } else if (lower.includes('veg') || fontMatch(lower, ['food', 'stall', 'eat'])) {
        responseText = "🥗 **Green Veggie Grill (Section 108)** is 60 meters away with only 2 minutes wait! Offers vegan empanadas, quinoa salads, and fresh fruit bowls. Recommended route: Turn right at Concourse B.";
      } else if (lower.includes('medical') || lower.includes('help')) {
        responseText = "🚑 **Medical Response Team 2** is stationed 35 meters to your north near Restroom 104. Defibrillator and first-aid medics are on standby. Average dispatch time: 1 min 20 sec.";
      } else if (lower.includes('gate 4') || lower.includes('bottleneck') || lower.includes('crowd')) {
        responseText = "🗺️ **Crowd Orchestration Action**: Re-routing 1,200 incoming fans via LED ground lighting and mobile app notifications to Gate 6. Gate 6 capacity is 85% free.";
      } else if (lower.includes('chant') || lower.includes('celebration')) {
        responseText = "🎉 **Generated Custom Victory Chant**:\n♪ 'Vamos Argentina, Pulse of the World! Stadium lights flash gold, champions forever bold!' ♪\nFireworks & emoji rain synced to section 104!";
      } else {
        responseText = `✨ **${agents.find(a => a.id === activeAgent)?.name} Answer**: I have analyzed real-time stadium sensors, camera streams, and crowd telemetry. All operational metrics for your request are optimal!`;
      }

      const aiMsg = {
        sender: 'ai',
        agentId: activeAgent,
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  function fontMatch(str, words) {
    return words.some(w => str.includes(w));
  }

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/30">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              MULTI-AGENT AI STADIUM OPERATING SYSTEM
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-glow/20 text-cyan-glow border border-cyan-glow/40 font-mono">
                12 ACTIVE AGENTS
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Natural language intelligence hub powered by Google Gemini, Vertex AI, and real-time venue telemetry.
            </p>
          </div>
        </div>
      </div>

      {/* Agents Selector Carousel */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {agents.map((ag) => {
          const Icon = ag.icon;
          const isSelected = activeAgent === ag.id;
          return (
            <button
              key={ag.id}
              onClick={() => setActiveAgent(ag.id)}
              className={`p-3 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between min-h-[90px] ${
                isSelected
                  ? 'bg-cyan-glow/20 border-cyan-glow shadow-glow-cyan scale-105'
                  : 'bg-obsidian-900/60 border-white/10 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className={`w-5 h-5 ${ag.color}`} />
                {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-glow animate-ping"></span>}
              </div>
              <div>
                <div className="font-display font-bold text-xs text-white truncate">{ag.name}</div>
                <div className="text-[10px] text-slate-400 truncate">{ag.role}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Chat Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Conversation Window */}
        <div className="lg:col-span-2 glass-panel rounded-3xl border border-white/10 p-6 flex flex-col h-[520px]">
          
          {/* Messages List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((m, idx) => {
              const isAi = m.sender === 'ai';
              const agentObj = agents.find(a => a.id === m.agentId) || agents[0];
              const Icon = agentObj.icon;

              return (
                <div
                  key={idx}
                  className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
                >
                  {isAi && (
                    <div className={`p-2 rounded-xl bg-obsidian-900 border border-white/10 ${agentObj.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  )}

                  <div className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed ${
                    isAi
                      ? 'bg-obsidian-900/90 border border-cyan-glow/30 text-slate-100 backdrop-blur-xl shadow-lg'
                      : 'bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-semibold shadow-glow-cyan'
                  }`}>
                    {isAi && (
                      <div className="flex items-center justify-between text-[10px] font-mono text-cyan-glow mb-1">
                        <span>{agentObj.name}</span>
                        <span>{m.timestamp}</span>
                      </div>
                    )}
                    <div className="whitespace-pre-line">{m.text}</div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="py-3 flex items-center gap-2 overflow-x-auto">
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => handleSend(qp)}
                className="px-3 py-1 rounded-xl bg-white/5 hover:bg-cyan-glow/20 border border-white/10 hover:border-cyan-glow/40 text-[11px] text-slate-300 hover:text-cyan-glow whitespace-nowrap transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2 pt-2 border-t border-white/10"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Ask ${agents.find(a => a.id === activeAgent)?.name}... e.g. "What should I worry about?"`}
              className="flex-1 bg-obsidian-900/90 border border-white/10 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-glow"
            />
            <button
              type="submit"
              className="p-3 rounded-2xl bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 hover:scale-105 transition-transform shadow-glow-cyan"
            >
              <Send className="w-4 h-4 font-bold" />
            </button>
          </form>

        </div>

        {/* Right Panel: Active Agent Telemetry & Capabilities */}
        <div className="space-y-4">
          
          <div className="glass-panel-glow p-5 rounded-3xl border border-cyan-glow/40 space-y-4">
            <div className="flex items-center gap-3">
              {React.createElement(agents.find(a => a.id === activeAgent)?.icon || Bot, { className: `w-6 h-6 ${agents.find(a => a.id === activeAgent)?.color}` })}
              <div>
                <h3 className="font-display font-bold text-white text-base">
                  {agents.find(a => a.id === activeAgent)?.name}
                </h3>
                <p className="text-xs text-slate-400">
                  Specialized Sub-Agent
                </p>
              </div>
            </div>

            <div className="p-3 bg-obsidian-900/90 rounded-2xl border border-white/10 text-xs space-y-2">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-slate-400">Model:</span>
                <span className="text-cyan-glow font-bold">Google Gemini 1.5 Pro</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-slate-400">Latency:</span>
                <span className="text-emerald-400 font-bold">42 ms</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-slate-400">Telemetry Stream:</span>
                <span className="text-gold-victory font-bold">CONNECTED</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Specialized Capabilities</span>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>Real-time autonomous venue risk detection</li>
                <li>Dynamic crowd re-routing via LED floor panels</li>
                <li>Predictive food & water shortage alerting</li>
                <li>Multilingual instant voice response</li>
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
