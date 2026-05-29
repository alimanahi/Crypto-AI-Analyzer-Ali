export default function AIAnalysis({ coin }) {
  const analysisText = {
    bitcoin: "Bitcoin is in a short-term corrective phase, but the recovery setup remains credible.",
    ethereum: "Ethereum is holding near support, showing stable market behavior with improving momentum.",
    tether: "USDT remains stable with minimal price movement and low volatility.",
  };

  return (
    <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-5 text-white shadow-lg shadow-black/20">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="section-label">AI analysis</p>
          <h3 className="mt-1 text-lg font-bold">Smart insights</h3>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
          High confidence
        </span>
      </div>
      <p className="leading-relaxed text-slate-200">
        {analysisText[coin] || "Loading market analysis..."}
      </p>
    </div>
  );
}
