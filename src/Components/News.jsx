import { useEffect, useState } from "react";

const feedUrl = "https://cointelegraph.com/rss/tag/bitcoin";
const rssProxyUrl = `/api/news?rss_url=${encodeURIComponent(feedUrl)}`;

function parseNewsFeed(payload) {
  const items = Array.isArray(payload?.items)
    ? payload.items
        .map((item) => ({
          title: item.title?.trim() || "",
          url: item.link?.trim() || "",
          time: item.pubDate?.trim() || "",
        }))
        .filter((item) => item.title && item.url)
    : [];

  return items;
}

export default function News() {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadNews() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(rssProxyUrl);

        if (!response.ok) {
          throw new Error(`News feed request failed with status ${response.status}`);
        }

        const payload = await response.json();
        const parsedItems = parseNewsFeed(payload)
          .slice(0, 6)
          .map((item) => ({ ...item, source: "Cointelegraph" }));

        if (isMounted) {
          setNewsItems(parsedItems);
        }
      } catch (err) {
        console.error("Failed to fetch news:", err);
        if (isMounted) {
          setError("Failed to load market news.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadNews();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="text-white">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="section-label">Market news</p>
          <h3 className="mt-1 text-lg font-bold">Crypto headlines</h3>
        </div>
        <span className="rounded-full bg-cyan-500/15 px-2.5 py-1 text-[10px] font-semibold text-cyan-200">
          Live stream
        </span>
      </div>

      {loading && (
        <p className="text-sm text-slate-300">Loading live crypto news...</p>
      )}

      {error && <p className="text-sm text-rose-300">{error}</p>}

      {!loading && !error && (
        <div className="space-y-3">
          {newsItems.map((item, index) => (
            <article
              key={index}
              className="rounded-2xl border border-white/10 bg-slate-900/80 p-3 transition hover:-translate-y-0.5 hover:border-cyan-300/50"
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.24em] text-cyan-200">
                  Live news
                </span>
                <span className="text-[10px] text-slate-400">{item.time || "Unknown date"}</span>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="block text-sm leading-relaxed text-slate-100 transition hover:text-cyan-300"
              >
                {item.title}
              </a>

              <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-slate-400">{item.source}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
