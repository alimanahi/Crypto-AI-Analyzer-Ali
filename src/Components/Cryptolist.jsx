import { useEffect, useState } from "react";
import { getCryptoList } from "../api/crypto";

export default function CryptoList({ onSelectCoin }) {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    getCryptoList().then((data) => {
      if (Array.isArray(data)) {
        setCoins(data);
      } else {
        setCoins([]);
      }
    });
  }, []);

  return (
    <div className="text-white">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="section-label">Market assets</p>
          <h2 className="mt-1 text-xl font-bold">Top movers</h2>
        </div>
        <span className="rounded-full bg-cyan-500/15 px-2.5 py-1 text-[10px] font-semibold text-cyan-200">
          Live
        </span>
      </div>

      <div className="space-y-2">
        {coins.length === 0 && (
          <p className="rounded-2xl border border-white/10 bg-slate-900/60 px-3 py-3 text-sm text-slate-300">
            Loading market assets...
          </p>
        )}

        {coins.map((coin) => {
          const price = coin.current_price ?? 0;
          const change = coin.price_change_percentage_24h ?? 0;

          return (
            <div
              key={coin.id}
              onClick={() => onSelectCoin(coin.id)}
              className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-slate-900/80 p-3 transition hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <img src={coin.image} className="h-8 w-8 rounded-full bg-white/5 p-0.5" alt={coin.name} />
                <div>
                  <p className="font-semibold text-white">{coin.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">{coin.symbol}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-semibold text-white">${price.toLocaleString()}</p>
                <p
                  className={
                    change > 0 ? "text-sm font-medium text-emerald-300" : "text-sm font-medium text-rose-300"
                  }
                >
                  {change.toFixed(2)}%
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
