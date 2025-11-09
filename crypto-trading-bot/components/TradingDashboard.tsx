'use client';

import { useState, useEffect } from 'react';
import { useTradingBot } from '@/hooks/useTradingBot';
import { PriceChart } from './PriceChart';

export function TradingDashboard() {
  const { botStatus, prices, portfolio, startBot, stopBot, performance } = useTradingBot();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-purple-300 text-sm font-semibold mb-2">Bot Status</h3>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${botStatus === 'running' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
            <span className="text-2xl font-bold text-white capitalize">{botStatus}</span>
          </div>
          <button
            onClick={botStatus === 'running' ? stopBot : startBot}
            className={`mt-4 w-full py-2 px-4 rounded-lg font-semibold transition-all ${
              botStatus === 'running'
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {botStatus === 'running' ? 'Stop Bot' : 'Start Bot'}
          </button>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-purple-300 text-sm font-semibold mb-2">Portfolio Value</h3>
          <p className="text-3xl font-bold text-white">${portfolio.totalValue.toLocaleString()}</p>
          <p className={`text-sm mt-2 ${performance.profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {performance.profitLoss >= 0 ? '+' : ''}{performance.profitLoss.toFixed(2)}%
            ({performance.profitLoss >= 0 ? '+' : ''}${performance.profitAmount.toFixed(2)})
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-purple-300 text-sm font-semibold mb-2">Total Trades</h3>
          <p className="text-3xl font-bold text-white">{performance.totalTrades}</p>
          <p className="text-sm mt-2 text-purple-300">
            Win Rate: <span className="text-green-400 font-semibold">{performance.winRate.toFixed(1)}%</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Live Prices</h3>
          <div className="space-y-4">
            {Object.entries(prices).map(([symbol, data]) => (
              <div key={symbol} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-xl">
                    {symbol === 'BTC' ? '₿' : symbol === 'ETH' ? 'Ξ' : '◈'}
                  </div>
                  <div>
                    <p className="font-bold text-white">{symbol}/USDT</p>
                    <p className="text-sm text-purple-300">${data.price.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${data.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {data.change >= 0 ? '+' : ''}{data.change.toFixed(2)}%
                  </p>
                  <p className="text-xs text-purple-300">24h</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Holdings</h3>
          <div className="space-y-4">
            {portfolio.holdings.map((holding) => (
              <div key={holding.symbol} className="p-4 bg-slate-700/30 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-white">{holding.symbol}</span>
                  <span className="text-purple-300">{holding.amount.toFixed(6)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-purple-300">Value:</span>
                  <span className="text-white font-semibold">${holding.value.toFixed(2)}</span>
                </div>
              </div>
            ))}
            {portfolio.holdings.length === 0 && (
              <p className="text-purple-300 text-center py-8">No holdings yet. Start the bot to begin trading!</p>
            )}
          </div>
        </div>
      </div>

      <PriceChart />
    </div>
  );
}
