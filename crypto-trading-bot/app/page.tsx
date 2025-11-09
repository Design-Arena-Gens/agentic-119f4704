'use client';

import { useState, useEffect } from 'react';
import { TradingDashboard } from '@/components/TradingDashboard';
import { BotConfig } from '@/components/BotConfig';
import { TradingHistory } from '@/components/TradingHistory';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <span className="text-5xl">🤖</span>
            Crypto Trading Bot
          </h1>
          <p className="text-purple-300">Automated cryptocurrency trading system</p>
        </header>

        <div className="mb-6 flex gap-4 border-b border-purple-700">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'text-white border-b-2 border-purple-400'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'config'
                ? 'text-white border-b-2 border-purple-400'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            Bot Configuration
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'history'
                ? 'text-white border-b-2 border-purple-400'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            Trading History
          </button>
        </div>

        <div className="animate-fadeIn">
          {activeTab === 'dashboard' && <TradingDashboard />}
          {activeTab === 'config' && <BotConfig />}
          {activeTab === 'history' && <TradingHistory />}
        </div>
      </div>
    </main>
  );
}
