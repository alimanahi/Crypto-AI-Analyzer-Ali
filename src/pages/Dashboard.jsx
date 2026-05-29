import { useState } from "react";
import PriceChart from "../Components/Pricechart";
import CryptoList from "../Components/Cryptolist";
import AIAnalysis from "../Components/AIAnalysis";
import Indicators from "../Components/Indicators";
import News from "../Components/News";

const quickStats = [
  { label: "Market Signal", value: "Smart Buy", accent: "text-emerald-300" },
  { label: "Status", value: "Live", accent: "text-cyan-300" },
  { label: "Live Data", value: "CoinGecko", accent: "text-violet-300" },
];

export default function Dashboard() {
  const [selectedCoin, setSelectedCoin] = useState("bitcoin");

  return (
    <div className="min-h-screen px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="glass-panel overflow-hidden p-5 sm:p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="section-label">Crypto market intelligence platform</p>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Crypto AI Analyzer</h1>
                <p className="text-sm text-slate-200/80 sm:text-base">
                  Real-time prices, technical indicators, market headlines, and AI-powered sentiment in one polished dashboard.
                </p>
              </div>
            </div>

            <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
              {quickStats.map((stat) => (
                <div key={stat.label} className="metric-card">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
                  <p className={`mt-2 text-lg font-bold ${stat.accent}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.9fr]">
          <section className="space-y-6">
            <div className="glass-panel p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="section-label">Price chart</p>
                  <h2 className="mt-1 text-xl font-bold">Live price analysis</h2>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                  7-day view
                </span>
              </div>
              <PriceChart coin={selectedCoin} />
            </div>

            <div className="glass-panel p-5 sm:p-6">
              <div className="mb-4">
                <p className="section-label">Technical indicators</p>
                <h2 className="mt-1 text-xl font-bold">Market momentum</h2>
              </div>
              <Indicators coin={selectedCoin} />
            </div>

            <div className="glass-panel p-5 sm:p-6">
              <News />
            </div>
          </section>

          <section className="space-y-6">
            <div className="glass-panel p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="section-label">Market assets</p>
                  <h2 className="mt-1 text-xl font-bold">Top movers</h2>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold text-cyan-300">
                  Market rank
                </span>
              </div>
              <CryptoList onSelectCoin={setSelectedCoin} />
            </div>

            <div className="glass-panel p-5 sm:p-6">
              <div className="mb-4">
                <p className="section-label">AI analysis</p>
                <h2 className="mt-1 text-xl font-bold">Smart insights</h2>
              </div>
              <AIAnalysis coin={selectedCoin} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
