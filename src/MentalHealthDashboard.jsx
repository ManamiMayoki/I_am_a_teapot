import React, { useState, useEffect } from 'react';
import Questionnaire from './components/Questionnaire'; // Updated path
import Tracker from './components/Tracker';             // Updated path

const MentalHealthDashboard = () => {
  const [riskScore, setRiskScore] = useState(25);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const interval = setInterval(() => {
      setRiskScore(prev => Math.min(100, Math.max(0, prev + (Math.random() * 4 - 2))));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (score) => {
    if (score < 30) return 'bg-green-500';
    if (score < 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <header className="max-w-5xl mx-auto mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">I_am_a_teapot 🫖</h1>
          <p className="text-slate-500">MindGuard Portal</p>
        </div>
        
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
          <div className={`h-3 w-3 rounded-full animate-pulse ${getStatusColor(riskScore)}`}></div>
          <span className="text-sm font-medium text-slate-700">
            Current Risk: {Math.round(riskScore)}%
          </span>
        </div>
      </header>

      <nav className="max-w-5xl mx-auto mb-6 flex gap-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`pb-2 px-1 cursor-pointer ${activeTab === 'dashboard' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500'}`}
        >Dashboard</button>
        <button 
          onClick={() => setActiveTab('survey')}
          className={`pb-2 px-1 cursor-pointer ${activeTab === 'survey' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500'}`}
        >Daily Check-in</button>
      </nav>

      <main className="max-w-5xl mx-auto">
        {activeTab === 'dashboard' ? <Tracker /> : <Questionnaire onComplete={() => setActiveTab('dashboard')} />}
      </main>
    </div>
  );
};

export default MentalHealthDashboard;