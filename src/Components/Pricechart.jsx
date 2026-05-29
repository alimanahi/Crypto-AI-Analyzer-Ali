import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { fetchProxyJson } from "../api/proxy";

export default function PriceChart({ coin }) {
  const [priceSeries, setPriceSeries] = useState([]);
  const [loading, setLoading] = useState(true);

  const displayCoin = coin.charAt(0).toUpperCase() + coin.slice(1);

  useEffect(() => {
    setLoading(true);

    fetchProxyJson(`https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`)
      .then((data) => {
        if (Array.isArray(data?.prices)) {
          setPriceSeries(data.prices.map(([timestamp, price]) => ({ x: timestamp, y: price })));
        } else {
          setPriceSeries([]);
        }
        setLoading(false);
      })
      .catch(() => {
        setPriceSeries([]);
        setLoading(false);
      });
  }, [coin]);

  const chartOptions = {
    chart: {
      id: "crypto-chart",
      background: "transparent",
      toolbar: { show: false },
    },
    grid: {
      borderColor: "rgba(148, 163, 184, 0.12)",
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: { colors: "#cbd5e1" },
        datetimeUTC: false,
      },
    },
    yaxis: {
      labels: { style: { colors: "#cbd5e1" } },
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    colors: ["#22c55e"],
    tooltip: {
      theme: "dark",
      x: {
        format: "dd MMM HH:mm",
      },
    },
  };

  const chartSeries = [
    {
      name: `${displayCoin} Price`,
      data: priceSeries,
    },
  ];

  return (
    <div className="text-white">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="section-label">Price chart</p>
          <h2 className="mt-1 text-xl font-bold">{displayCoin} price trend (7 days)</h2>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
          Live
        </span>
      </div>

      {loading ? (
        <p className="rounded-2xl border border-white/10 bg-slate-900/60 px-3 py-3 text-sm text-slate-300">Loading chart data...</p>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70">
          <Chart
            options={chartOptions}
            series={chartSeries}
            type="line"
            height={300}
          />
        </div>
      )}
    </div>
  );
}
