'use client';

import { useState, useEffect } from 'react';

interface Trade {
  id: string;
  timestamp: Date;
  symbol: string;
  type: 'BUY' | 'SELL';
  amount: number;
  price: number;
  total: number;
  profit?: number;
  status: 'completed' | 'pending' | 'failed';
}

export function TradingHistory() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [filter, setFilter] = useState<'all' | 'BUY' | 'SELL'>('all');

  useEffect(() => {
    const savedTrades = localStorage.getItem('tradingHistory');
    if (savedTrades) {
      const parsed = JSON.parse(savedTrades);
      setTrades(parsed.map((t: any) => ({ ...t, timestamp: new Date(t.timestamp) })));
    }
  }, []);

  const filteredTrades = filter === 'all' ? trades : trades.filter(t => t.type === filter);

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear all trading history?')) {
      localStorage.removeItem('tradingHistory');
      setTrades([]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Trading History</h2>
          <div className="flex gap-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="bg-slate-700 text-white border border-purple-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Trades</option>
              <option value="BUY">Buy Orders</option>
              <option value="SELL">Sell Orders</option>
            </select>
            {trades.length > 0 && (
              <button
                onClick={clearHistory}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all"
              >
                Clear History
              </button>
            )}
          </div>
        </div>

        {filteredTrades.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <p className="text-purple-300 text-lg">No trading history yet</p>
            <p className="text-purple-400 text-sm mt-2">Start the bot to begin tracking trades</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-purple-500/30">
                  <th className="text-left text-purple-300 font-semibold py-3 px-4">Time</th>
                  <th className="text-left text-purple-300 font-semibold py-3 px-4">Pair</th>
                  <th className="text-left text-purple-300 font-semibold py-3 px-4">Type</th>
                  <th className="text-right text-purple-300 font-semibold py-3 px-4">Amount</th>
                  <th className="text-right text-purple-300 font-semibold py-3 px-4">Price</th>
                  <th className="text-right text-purple-300 font-semibold py-3 px-4">Total</th>
                  <th className="text-right text-purple-300 font-semibold py-3 px-4">P/L</th>
                  <th className="text-center text-purple-300 font-semibold py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrades.map((trade) => (
                  <tr key={trade.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                    <td className="py-4 px-4 text-white text-sm">
                      {trade.timestamp.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-white font-semibold">{trade.symbol}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        trade.type === 'BUY'
                          ? 'bg-green-900/50 text-green-300'
                          : 'bg-red-900/50 text-red-300'
                      }`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-white">{trade.amount.toFixed(6)}</td>
                    <td className="py-4 px-4 text-right text-white">${trade.price.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right text-white font-semibold">${trade.total.toFixed(2)}</td>
                    <td className="py-4 px-4 text-right">
                      {trade.profit !== undefined ? (
                        <span className={trade.profit >= 0 ? 'text-green-400' : 'text-red-400'}>
                          {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-purple-400">-</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-2 py-1 rounded text-xs ${
                        trade.status === 'completed'
                          ? 'bg-green-900/50 text-green-300'
                          : trade.status === 'pending'
                          ? 'bg-yellow-900/50 text-yellow-300'
                          : 'bg-red-900/50 text-red-300'
                      }`}>
                        {trade.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredTrades.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-700/30 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Total Trades</p>
              <p className="text-2xl font-bold text-white">{trades.length}</p>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Buy Orders</p>
              <p className="text-2xl font-bold text-green-400">{trades.filter(t => t.type === 'BUY').length}</p>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Sell Orders</p>
              <p className="text-2xl font-bold text-red-400">{trades.filter(t => t.type === 'SELL').length}</p>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Total P/L</p>
              <p className={`text-2xl font-bold ${
                trades.reduce((sum, t) => sum + (t.profit || 0), 0) >= 0
                  ? 'text-green-400'
                  : 'text-red-400'
              }`}>
                ${trades.reduce((sum, t) => sum + (t.profit || 0), 0).toFixed(2)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
