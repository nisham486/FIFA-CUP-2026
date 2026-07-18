import React, { useState } from 'react';
import { Navigation, Sparkles, MapPin, ArrowRight, ShieldCheck, Accessibility, Utensils } from 'lucide-react';

export default function SmartNavigation() {
  const [query, setQuery] = useState("I'm with my grandmother and need wheelchair access to Section 108");
  const [activeRoute, setActiveRoute] = useState({
    steps: [
      { text: "Enter through Gate 6 (Wheelchair Accessible Ramp)", distance: "20 meters" },
      { text: "Take Elevator B to Level 1 Concourse", distance: "45 meters" },
      { text: "Follow illuminated Cyan LED floor path to Section 108", distance: "30 meters" }
    ],
    eta: "4 Mins",
    crowdLevel: "Low (5% Queue)"
  });

  const handleRouteQuery = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (query.toLowerCase().includes('veg')) {
      setActiveRoute({
        steps: [
          { text: "Proceed along Concourse West to Section 108", distance: "40 meters" },
          { text: "Green Veggie Grill B is on your left next to Gate 7", distance: "15 meters" }
        ],
        eta: "2 Mins",
        crowdLevel: "Very Low (1 min wait)"
      });
    } else {
      setActiveRoute({
        steps: [
          { text: "Follow LED green illuminated corridor to Elevator A", distance: "25 meters" },
          { text: "Direct express route to your seat", distance: "35 meters" }
        ],
        eta: "3 Mins",
        crowdLevel: "Optimal"
      });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/30">
            <Navigation className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              NATURAL LANGUAGE AI NAVIGATION
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-glow/20 text-cyan-glow border border-cyan-glow/40 font-mono">
                DYNAMIC LED WAYFINDING
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Type natural queries like "I'm with my grandmother" or "Take me to vegetarian food" for instant dynamic routes.
            </p>
          </div>
        </div>
      </div>

      {/* Query Form */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
        <form onSubmit={handleRouteQuery} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your navigation request..."
            className="flex-1 bg-obsidian-900 border border-white/10 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-glow"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-black text-xs uppercase tracking-wider shadow-glow-cyan hover:scale-105 transition-transform"
          >
            GENERATE AI ROUTE
          </button>
        </form>

        {/* Route Steps Output */}
        <div className="p-6 bg-obsidian-950 rounded-2xl border border-cyan-glow/30 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-glow font-bold">ESTIMATED TRANSIT: {activeRoute.eta}</span>
            <span className="text-emerald-400 font-bold">CROWD: {activeRoute.crowdLevel}</span>
          </div>

          <div className="space-y-3">
            {activeRoute.steps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-obsidian-900/90 rounded-xl border border-white/10 text-xs text-slate-200">
                <span className="p-2 rounded-lg bg-cyan-glow/10 text-cyan-glow font-bold font-mono">
                  {idx + 1}
                </span>
                <span className="flex-1">{step.text}</span>
                <span className="text-[11px] font-mono text-slate-400">{step.distance}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
