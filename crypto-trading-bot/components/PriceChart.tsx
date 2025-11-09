'use client';

import { useEffect, useRef, useState } from 'react';

interface DataPoint {
  time: number;
  price: number;
}

export function PriceChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedSymbol, setSelectedSymbol] = useState('BTC');
  const [priceHistory, setPriceHistory] = useState<{ [key: string]: DataPoint[] }>({
    BTC: [],
    ETH: [],
    BNB: []
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setPriceHistory(prev => {
        const newHistory = { ...prev };
        Object.keys(newHistory).forEach(symbol => {
          const basePrice = symbol === 'BTC' ? 45000 : symbol === 'ETH' ? 2500 : 350;
          const lastPrice = newHistory[symbol].length > 0
            ? newHistory[symbol][newHistory[symbol].length - 1].price
            : basePrice;
          const change = (Math.random() - 0.5) * basePrice * 0.02;
          const newPrice = Math.max(lastPrice + change, basePrice * 0.5);

          newHistory[symbol] = [
            ...newHistory[symbol].slice(-50),
            { time: now, price: newPrice }
          ];
        });
        return newHistory;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const data = priceHistory[selectedSymbol];
    if (data.length < 2) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    const prices = data.map(d => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice || 1;

    // Draw grid
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const y = padding + (height - 2 * padding) * i / 4;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();

      const price = maxPrice - (priceRange * i / 4);
      ctx.fillStyle = 'rgba(168, 85, 247, 0.6)';
      ctx.font = '12px monospace';
      ctx.fillText(`$${price.toFixed(0)}`, 5, y + 4);
    }

    // Draw line
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((point, i) => {
      const x = padding + (width - 2 * padding) * i / (data.length - 1);
      const y = padding + (height - 2 * padding) * (1 - (point.price - minPrice) / priceRange);

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw gradient fill
    const lastX = padding + (width - 2 * padding);
    const lastY = padding + (height - 2 * padding) * (1 - (data[data.length - 1].price - minPrice) / priceRange);

    ctx.lineTo(lastX, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, 'rgba(168, 85, 247, 0.3)');
    gradient.addColorStop(1, 'rgba(168, 85, 247, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();

  }, [priceHistory, selectedSymbol]);

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-white">Price Chart</h3>
        <div className="flex gap-2">
          {['BTC', 'ETH', 'BNB'].map(symbol => (
            <button
              key={symbol}
              onClick={() => setSelectedSymbol(symbol)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedSymbol === symbol
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-700 text-purple-300 hover:bg-slate-600'
              }`}
            >
              {symbol}
            </button>
          ))}
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={800}
        height={400}
        className="w-full h-auto"
      />
      {priceHistory[selectedSymbol].length > 0 && (
        <div className="mt-4 text-center">
          <span className="text-purple-300 text-sm">Current Price: </span>
          <span className="text-white text-2xl font-bold">
            ${priceHistory[selectedSymbol][priceHistory[selectedSymbol].length - 1]?.price.toFixed(2)}
          </span>
        </div>
      )}
    </div>
  );
}
