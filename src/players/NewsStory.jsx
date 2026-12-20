import { useState } from "react";
import "./news-wire.css";

function topic(title = "") {
  if (/bitcoin|\bbtc\b|halving/i.test(title)) return "bitcoin";
  if (/ethereum|\beth\b|smart contract|ether /i.test(title)) return "ethereum";
  if (/law|regulat|\bsec\b|court|wallet|hack|security|fraud|legal/i.test(title)) return "security";
  return "network";
}

export default function NewsStory({ article, featured = false }) {
  const [failed, setFailed] = useState(false);
  const image = article.image_url && !failed;
  const date = article.published_at;
  return <article className={"wire-story" + (featured ? " wire-story--featured" : "")}>
    <a className="wire-story__visual" href={article.url} target="_blank" rel="noopener noreferrer"
      aria-label={"Open source: " + article.title}>
      {image ? <img src={article.image_url} alt="" loading="lazy" referrerPolicy="no-referrer"
        onError={() => setFailed(true)} /> :
        <span className={"wire-story__art wire-story__art--" + topic(article.title)} />}
      {!image && <small>BlockQuest illustration</small>}
    </a>
    <div className="wire-story__copy">
      <div className="wire-story__meta"><span>{article.source}</span>
        {date && <time dateTime={date}>{new Date(date).toLocaleDateString()}</time>}
      </div>
      <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title} ↗</a></h3>
      {article.summary && <p>{article.summary}{article.summary.length >= 320 ? "…" : ""}</p>}
      <a className="wire-story__link" href={article.url} target="_blank" rel="noopener noreferrer">Read original ↗</a>
    </div>
  </article>;
}
