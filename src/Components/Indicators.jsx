import { useEffect, useState } from "react";
import { fetchProxyJson } from "../api/proxy";

export default function Indicators({ coin }) {
  const [indicators, setIndicators] = useState(null);

  useEffect(() => {
    fetchProxyJson(`https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`)
      .then((data) => {
        if (data?.prices) {
          const prices = data.prices.map((p) => p[1]);
          const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
          const rsi = Math.min(100, Math.max(0, (avg / prices[0]) * 50));
          const macd = (prices[prices.length - 1] - avg).toFixed(2);
          setIndicators({ rsi, macd, sma: avg.toFixed(2) });
        }
      });
  }, [coin]);

  if (!indicators) return <p className="rounded-2xl border border-white/10 bg-slate-900/60 px-3 py-3 text-sm text-slate-300">Loading indicators...</p>;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="metric-card text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">RSI</p>
        <p className="mt-2 text-xl font-bold text-emerald-300">{indicators.rsi.toFixed(2)}</p>
      </div>
      <div className="metric-card text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">MACD</p>
        <p className="mt-2 text-xl font-bold text-cyan-300">{indicators.macd}</p>
      </div>
      <div className="metric-card text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">SMA</p>
        <p className="mt-2 text-xl font-bold text-amber-300">${indicators.sma}</p>
      </div>
    </div>
  );
}
