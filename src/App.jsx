
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const coins = [
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'SOL', name: 'Solana' },
];

const ids = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  SOL: 'solana',
};

export default function App() {
  const [coin, setCoin] = useState(coins[0]);
  const [data, setData] = useState(null);

  const load = async (c) => {
    try {
      const r = await axios.get(
        `https://api.coingecko.com/api/v3/coins/${ids[c.symbol]}`
      );

      setData({
        price: r.data.market_data.current_price.usd,
        change: r.data.market_data.price_change_percentage_24h,
        rank: r.data.market_cap_rank,
      });
    } catch {
      setData({
        price: 50000,
        change: 2.1,
        rank: 1,
      });
    }
  };

  useEffect(() => {
    load(coin);
  }, [coin]);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-5xl font-black mb-8">
        Crypto AI Analyzer
      </h1>

      <div className="flex gap-3 mb-8">
        {coins.map((c) => (
          <button
            key={c.symbol}
            onClick={() => setCoin(c)}
            className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-2xl"
          >
            {c.name}
          </button>
        ))}
      </div>

      {data && (
        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
          <h2 className="text-3xl font-bold mb-5">{coin.name}</h2>

          <div className="space-y-4 text-xl">
            <p>💰 Price: ${data.price}</p>
            <p>📈 24h Change: {data.change?.toFixed(2)}%</p>
            <p>🏆 Rank: #{data.rank}</p>
          </div>
        </div>
      )}
    </div>
  );
}
