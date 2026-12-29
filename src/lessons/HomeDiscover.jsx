import { useEffect, useState } from "react";
import { Link } from "react-router";
import { LocalText } from "../language/LanguageContext";

const API = import.meta.env.VITE_API;

export default function HomeDiscover() {
  const [articles, setArticles] = useState([]);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(API + "/news/live", { signal: controller.signal })
      .then(response => { if (!response.ok) throw Error(); return response.json(); })
      .then(data => setArticles((data.articles || []).slice(0, 3)))
      .catch(error => { if (error.name !== "AbortError") setUnavailable(true); });
    return () => controller.abort();
  }, []);
  return <section className="home-discover" aria-labelledby="discover-title">
    <header><div><small>BLOCKQUEST · WORLD WIRE</small>
      <h2 id="discover-title"><LocalText>Crypto Newsroom</LocalText></h2></div>
      <Link to="/news"><LocalText>Visit newsroom</LocalText> →</Link></header>
    <div className="home-discover__stories">
      {articles.map(article => <a key={article.url} href={article.url} target="_blank" rel="noreferrer">
        {article.image_url && <img src={article.image_url} alt="" loading="lazy" referrerPolicy="no-referrer"
          onError={event => { event.currentTarget.hidden = true; }} />}
        <small>{article.source}</small><strong>{article.title}</strong><span>↗</span>
      </a>)}
      {!articles.length && <p><LocalText>{unavailable ? "News feed is temporarily unavailable." : "Explore the latest blockchain stories in the newsroom."}</LocalText></p>}
    </div>
    <Link className="home-discover__team" to="/about"><span aria-hidden="true">✦</span>
      <div><strong><LocalText>Meet the BlockQuest Team</LocalText></strong>
        <small><LocalText>Meet the people and guides behind the adventure.</LocalText></small></div><b>→</b>
    </Link>
  </section>;
}
