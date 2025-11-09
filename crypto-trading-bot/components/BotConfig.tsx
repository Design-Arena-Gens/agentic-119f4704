'use client';

import { useState, useEffect } from 'react';

export function BotConfig() {
  const [config, setConfig] = useState({
    strategy: 'momentum',
    riskLevel: 'medium',
    maxTradeAmount: 1000,
    stopLoss: 5,
    takeProfit: 10,
    tradingPairs: ['BTC/USDT', 'ETH/USDT', 'BNB/USDT'],
    indicators: {
      rsi: true,
      macd: true,
      ema: true,
      bollinger: false
    }
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedConfig = localStorage.getItem('botConfig');
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('botConfig', JSON.stringify(config));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Bot Configuration</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-purple-300 font-semibold mb-2">Trading Strategy</label>
            <select
              value={config.strategy}
              onChange={(e) => setConfig({ ...config, strategy: e.target.value })}
              className="w-full bg-slate-700 text-white border border-purple-500/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="momentum">Momentum Trading</option>
              <option value="meanReversion">Mean Reversion</option>
              <option value="breakout">Breakout Strategy</option>
              <option value="scalping">Scalping</option>
              <option value="grid">Grid Trading</option>
            </select>
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-2">Risk Level</label>
            <select
              value={config.riskLevel}
              onChange={(e) => setConfig({ ...config, riskLevel: e.target.value })}
              className="w-full bg-slate-700 text-white border border-purple-500/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="low">Low (Conservative)</option>
              <option value="medium">Medium (Balanced)</option>
              <option value="high">High (Aggressive)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-purple-300 font-semibold mb-2">Max Trade Amount ($)</label>
              <input
                type="number"
                value={config.maxTradeAmount}
                onChange={(e) => setConfig({ ...config, maxTradeAmount: parseFloat(e.target.value) })}
                className="w-full bg-slate-700 text-white border border-purple-500/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-purple-300 font-semibold mb-2">Stop Loss (%)</label>
              <input
                type="number"
                value={config.stopLoss}
                onChange={(e) => setConfig({ ...config, stopLoss: parseFloat(e.target.value) })}
                className="w-full bg-slate-700 text-white border border-purple-500/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-purple-300 font-semibold mb-2">Take Profit (%)</label>
              <input
                type="number"
                value={config.takeProfit}
                onChange={(e) => setConfig({ ...config, takeProfit: parseFloat(e.target.value) })}
                className="w-full bg-slate-700 text-white border border-purple-500/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-3">Technical Indicators</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(config.indicators).map(([indicator, enabled]) => (
                <label key={indicator} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => setConfig({
                      ...config,
                      indicators: { ...config.indicators, [indicator]: e.target.checked }
                    })}
                    className="w-5 h-5 accent-purple-600"
                  />
                  <span className="text-white uppercase">{indicator}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-purple-300 font-semibold mb-3">Active Trading Pairs</label>
            <div className="space-y-2">
              {config.tradingPairs.map((pair) => (
                <div key={pair} className="flex items-center justify-between bg-slate-700/30 rounded-lg px-4 py-3">
                  <span className="text-white font-semibold">{pair}</span>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            {saved ? '✓ Configuration Saved!' : 'Save Configuration'}
          </button>
        </div>
      </div>

      <div className="mt-6 bg-yellow-900/30 border border-yellow-500/50 rounded-xl p-6">
        <div className="flex gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <h3 className="text-yellow-300 font-bold mb-2">Demo Mode</h3>
            <p className="text-yellow-100 text-sm">
              This is a simulation for educational purposes only. No real trades are executed.
              To trade with real funds, you need to connect to an exchange API (Binance, Coinbase, etc.)
              with proper API keys and risk management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
