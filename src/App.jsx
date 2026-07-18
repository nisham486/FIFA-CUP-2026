import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Stadium3D from './components/Stadium3D';
import DigitalTwinMap from './components/DigitalTwinMap';
import AIAssistantConsole from './components/AIAssistantConsole';
import Photobooth from './components/Photobooth';
import TimeCapsule from './components/TimeCapsule';
import AccessibilityAI from './components/AccessibilityAI';
import FanAura from './components/FanAura';
import VolunteerPortal from './components/VolunteerPortal';
import SustainabilityHub from './components/SustainabilityHub';
import SmartNavigation from './components/SmartNavigation';
import TransportationCenter from './components/TransportationCenter';
import EmergencyCenter from './components/EmergencyCenter';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AboutPlatform from './components/AboutPlatform';
import GoalCelebrationModal from './components/GoalCelebrationModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('stadium');
  const [goalCount, setGoalCount] = useState(0);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);

  const handleTriggerGoal = () => {
    setGoalCount(prev => prev + 1);
    setIsGoalModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-slate-100 flex flex-col justify-between selection:bg-cyan-glow selection:text-obsidian-950">
      
      {/* Vision Pro Floating Glass Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onTriggerGoal={handleTriggerGoal}
        goalCount={goalCount}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 space-y-6">
        
        {activeTab === 'stadium' && (
          <Stadium3D onTriggerGoal={handleTriggerGoal} goalCount={goalCount} />
        )}

        {activeTab === 'twin' && (
          <DigitalTwinMap />
        )}

        {activeTab === 'ai-os' && (
          <AIAssistantConsole />
        )}

        {activeTab === 'photobooth' && (
          <Photobooth />
        )}

        {activeTab === 'time-capsule' && (
          <TimeCapsule />
        )}

        {activeTab === 'accessibility' && (
          <AccessibilityAI />
        )}

        {activeTab === 'aura' && (
          <FanAura />
        )}

        {activeTab === 'navigation' && (
          <SmartNavigation />
        )}

        {activeTab === 'volunteer' && (
          <VolunteerPortal />
        )}

        {activeTab === 'sustainability' && (
          <SustainabilityHub />
        )}

        {activeTab === 'transit' && (
          <TransportationCenter />
        )}

        {activeTab === 'emergency' && (
          <EmergencyCenter />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard />
        )}

        {activeTab === 'about' && (
          <AboutPlatform />
        )}

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/10 bg-obsidian-900/80 backdrop-blur-xl text-center text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>FIFA PULSE AI © 2026 • THE WORLD'S FIRST EMOTIONALLY INTELLIGENT STADIUM OS</span>
          <span className="text-cyan-glow font-bold">POWERED BY GOOGLE GEMINI & VERTEX AI</span>
        </div>
      </footer>

      {/* Global Goal Celebration Modal */}
      <GoalCelebrationModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        goalCount={goalCount}
      />

    </div>
  );
}
