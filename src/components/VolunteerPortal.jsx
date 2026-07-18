import React, { useState } from 'react';
import { 
  Users, 
  CheckCircle2, 
  AlertTriangle, 
  MapPin, 
  Radio, 
  Sparkles 
} from 'lucide-react';

export default function VolunteerPortal() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Assist Wheelchair Fan to Gate 6', location: 'Section 104', priority: 'High', status: 'Pending', time: '2 mins ago' },
    { id: 2, title: 'Redistribute Crowd Bottleneck', location: 'Gate 4 Concourse', priority: 'Urgent', status: 'Pending', time: '1 min ago' },
    { id: 3, title: 'Lost Child Assistance', location: 'Taco Zone B', priority: 'Critical', status: 'Accepted', time: 'Just now' }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t));
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/30">
            <Users className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              AI VOLUNTEER COPILOT PORTAL
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/40 font-mono">
                1,420 VOLUNTEERS ON DUTY
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Autonomous task dispatching and natural language guidance for stadium staff & volunteers.
            </p>
          </div>
        </div>
      </div>

      {/* Task Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <h3 className="font-display font-bold text-white text-base flex items-center gap-2">
            <Radio className="w-5 h-5 text-purple-400 animate-pulse" />
            AI DISPATCHED INCIDENT QUEUE
          </h3>

          <div className="space-y-3">
            {tasks.map(task => (
              <div key={task.id} className="p-4 bg-obsidian-900/90 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      task.priority === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500' : 'bg-gold-victory/20 text-gold-victory border border-gold-victory'
                    }`}>
                      {task.priority}
                    </span>
                    <span className="text-xs font-bold text-white">{task.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-cyan-glow" />
                    <span>{task.location}</span>
                    <span>• {task.time}</span>
                  </div>
                </div>

                <button
                  onClick={() => toggleTask(task.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    task.status === 'Completed'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500'
                      : 'bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 shadow-glow-cyan'
                  }`}
                >
                  {task.status === 'Completed' ? 'COMPLETED ✓' : 'ACCEPT TASK'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI Volunteer Guidelines */}
        <div className="glass-panel-glow p-6 rounded-3xl border border-purple-500/40 space-y-4">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI NATURAL LANGUAGE INSTRUCTIONS</span>
          </div>

          <div className="p-4 bg-obsidian-950 rounded-2xl border border-white/10 text-xs text-slate-200 leading-relaxed font-mono">
            "Volunteers near Gate 4: Please guide crowd gently toward North Escalators. Dynamic LED floor strips are lit cyan."
          </div>
        </div>
      </div>

    </div>
  );
}
