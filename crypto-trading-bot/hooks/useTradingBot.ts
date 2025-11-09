import { useState, useEffect, useCallback } from 'react';

interface PriceData {
  price: number;
  change: number;
}

interface Holding {
  symbol: string;
  amount: number;
  value: number;
  avgBuyPrice: number;
}

interface Portfolio {
  totalValue: number;
  holdings: Holding[];
  cash: number;
}

interface Performance {
  totalTrades: number;
  profitLoss: number;
  profitAmount: number;
  winRate: number;
}

export function useTradingBot() {
  const [botStatus, setBotStatus] = useState<'stopped' | 'running'>('stopped');
  const [prices, setPrices] = useState<{ [key: string]: PriceData }>({
    BTC: { price: 45000, change: 0 },
    ETH: { price: 2500, change: 0 },
    BNB: { price: 350, change: 0 }
  });
  const [portfolio, setPortfolio] = useState<Portfolio>({
    totalValue: 10000,
    holdings: [],
    cash: 10000
  });
  const [performance, setPerformance] = useState<Performance>({
    totalTrades: 0,
    profitLoss: 0,
    profitAmount: 0,
    winRate: 0
  });

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => {
        const newPrices = { ...prev };
        Object.keys(newPrices).forEach(symbol => {
          const change = (Math.random() - 0.5) * 5;
          const oldPrice = newPrices[symbol].price;
          newPrices[symbol] = {
            price: Math.max(oldPrice * (1 + change / 100), oldPrice * 0.5),
            change: newPrices[symbol].change + change
          };
        });
        return newPrices;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Update portfolio value based on price changes
  useEffect(() => {
    setPortfolio(prev => {
      const newHoldings = prev.holdings.map(holding => ({
        ...holding,
        value: holding.amount * prices[holding.symbol]?.price || 0
      }));

      const totalHoldingsValue = newHoldings.reduce((sum, h) => sum + h.value, 0);
      const totalValue = totalHoldingsValue + prev.cash;

      return {
        ...prev,
        holdings: newHoldings,
        totalValue
      };
    });
  }, [prices]);

  // Trading bot logic
  useEffect(() => {
    if (botStatus !== 'running') return;

    const tradingInterval = setInterval(() => {
      const config = JSON.parse(localStorage.getItem('botConfig') || '{"strategy":"momentum","maxTradeAmount":1000}');
      const symbols = Object.keys(prices);
      const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
      const priceData = prices[randomSymbol];

      // Simple momentum strategy
      if (Math.abs(priceData.change) > 2) {
        const shouldBuy = priceData.change > 2 && portfolio.cash > config.maxTradeAmount;
        const holding = portfolio.holdings.find(h => h.symbol === randomSymbol);
        const shouldSell = priceData.change < -2 && holding && holding.amount > 0;

        if (shouldBuy) {
          executeTrade('BUY', randomSymbol, config.maxTradeAmount / priceData.price, priceData.price);
        } else if (shouldSell && holding) {
          executeTrade('SELL', randomSymbol, holding.amount * 0.3, priceData.price);
        }
      }
    }, 8000);

    return () => clearInterval(tradingInterval);
  }, [botStatus, prices, portfolio]);

  const executeTrade = useCallback((type: 'BUY' | 'SELL', symbol: string, amount: number, price: number) => {
    const total = amount * price;

    setPortfolio(prev => {
      if (type === 'BUY' && prev.cash < total) return prev;

      const newHoldings = [...prev.holdings];
      const holdingIndex = newHoldings.findIndex(h => h.symbol === symbol);

      if (type === 'BUY') {
        if (holdingIndex >= 0) {
          const existing = newHoldings[holdingIndex];
          const totalAmount = existing.amount + amount;
          const avgPrice = ((existing.avgBuyPrice * existing.amount) + (price * amount)) / totalAmount;
          newHoldings[holdingIndex] = {
            ...existing,
            amount: totalAmount,
            avgBuyPrice: avgPrice,
            value: totalAmount * price
          };
        } else {
          newHoldings.push({
            symbol,
            amount,
            value: total,
            avgBuyPrice: price
          });
        }

        return {
          ...prev,
          cash: prev.cash - total,
          holdings: newHoldings,
          totalValue: prev.totalValue
        };
      } else {
        if (holdingIndex < 0 || newHoldings[holdingIndex].amount < amount) return prev;

        const holding = newHoldings[holdingIndex];
        const profit = (price - holding.avgBuyPrice) * amount;

        if (holding.amount <= amount) {
          newHoldings.splice(holdingIndex, 1);
        } else {
          newHoldings[holdingIndex] = {
            ...holding,
            amount: holding.amount - amount,
            value: (holding.amount - amount) * price
          };
        }

        setPerformance(prev => {
          const newTotalTrades = prev.totalTrades + 1;
          const newProfitAmount = prev.profitAmount + profit;
          const wins = profit > 0 ? (prev.winRate * prev.totalTrades / 100) + 1 : (prev.winRate * prev.totalTrades / 100);

          return {
            totalTrades: newTotalTrades,
            profitLoss: (newProfitAmount / 10000) * 100,
            profitAmount: newProfitAmount,
            winRate: (wins / newTotalTrades) * 100
          };
        });

        // Save to history
        const trade = {
          id: Date.now().toString(),
          timestamp: new Date(),
          symbol: `${symbol}/USDT`,
          type,
          amount,
          price,
          total,
          profit,
          status: 'completed' as const
        };

        const history = JSON.parse(localStorage.getItem('tradingHistory') || '[]');
        history.push(trade);
        localStorage.setItem('tradingHistory', JSON.stringify(history.slice(-100)));

        return {
          ...prev,
          cash: prev.cash + total,
          holdings: newHoldings,
          totalValue: prev.totalValue
        };
      }
    });
  }, []);

  const startBot = useCallback(() => {
    setBotStatus('running');
  }, []);

  const stopBot = useCallback(() => {
    setBotStatus('stopped');
  }, []);

  return {
    botStatus,
    prices,
    portfolio,
    performance,
    startBot,
    stopBot
  };
}
