import { useEffect, useState } from "react";
import NewsStory from "./NewsStory";
import "./news-wire.css";

const API = import.meta.env.VITE_API;
export default function LiveNews() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [source, setSource] = useState("All sources");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      try {
        const response = await fetch(API + "/news/live", { signal: controller.signal });
        if (!response.ok) throw new Error("Live feed is temporarily unavailable.");
        setData(await response.json());
        setError("");
      } catch (failure) {
        if (failure.name !== "AbortError") setError(failure.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    const timer = setInterval(load, 300000);
    return () => { controller.abort(); clearInterval(timer); };
  }, [refresh]);
  const sources = [...new Set((data?.articles || []).map(article => article.source))];
  const articles = (data?.articles || []).filter(article =>
    (source === "All sources" || article.source === source) &&
    (article.title + " " + (article.summary || "")).toLowerCase().includes(search.toLowerCase().trim()));
  return <section className="news-wire-board">
    <header className="news-wire-board__header">
      <div><p className="feature-kicker">BLOCKQUEST · WORLD WIRE</p><h2>Crypto Newsroom</h2>
        <p>Follow market, network and security stories from their original publishers.</p></div>
      <button disabled={loading} onClick={() => setRefresh(value => value + 1)}>{loading ? "Updating…" : "Refresh"}</button>
    </header>
    <div className="news-wire-board__filters">
      <label>Search stories <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Bitcoin, wallets…" /></label>
      <label>Source <select value={source} onChange={event => setSource(event.target.value)}>
        {["All sources", ...sources].map(name => <option key={name}>{name}</option>)}
      </select></label>
    </div>
    {error && <p role="alert">{error}</p>}
    {data?.stale && <p role="status">Sources are temporarily unavailable. Cached stories are shown when available.</p>}
    {!data && loading && <p>Loading stories…</p>}
    {data && !articles.length && <p>No matching stories right now.</p>}
    <div className="wire-story-grid">{articles.map((article, index) =>
      <NewsStory key={article.url} article={article} featured={index === 0} />)}</div>
    {data?.time > 0 && <small>Updated {new Date(data.time).toLocaleString()} · checks every 5 minutes</small>}
  </section>;
}
