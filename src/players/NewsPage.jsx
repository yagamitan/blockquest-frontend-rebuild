import { LocalText } from "../language/LanguageContext";
import LiveNews from "./LiveNews";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/auth-context";
import "./explorer-platform.css";

const API = import.meta.env.VITE_API;
const empty = { title: "", summary: "", body: "", source: "", published: false };

export default function NewsPage({ manage = false }) {
  const { token, isAdmin } = useAuth();
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const load=useCallback(async()=>{
    const response = await fetch(API + "/news" + (manage ? "/manage" : ""), {
      headers: token ? { Authorization: "Bearer " + token } : {},
    });
    if (!response.ok) throw new Error("Could not load news.");
    setArticles(await response.json());
  },[token,manage]);
  useEffect(() => {
    if (manage && !isAdmin) return;
    load().catch((error) => setMessage(error.message));
  }, [load, isAdmin, manage]);

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await fetch(API + "/news/manage" + (editing ? "/" + editing : ""), {
        method: editing ? "PUT" : "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(await response.text());
      setForm(empty); setEditing(null); setMessage("Article saved.");
      await load();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  async function remove(id) {
    if (!window.confirm("Permanently delete this article?")) return;
    setBusy(true);
    try {
      const response = await fetch(API + "/news/manage/" + id, {
        method: "DELETE", headers: { Authorization: "Bearer " + token },
      });
      if (!response.ok) throw new Error(await response.text());
      if (editing === id) { setEditing(null); setForm(empty); }
      setMessage("Article deleted."); await load();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  if (manage && !isAdmin) return <section className="feature-page"><h1><LocalText>Admin access required</LocalText></h1><Link to="/news"><LocalText>Back to news</LocalText></Link></section>;
  return <section className="feature-page news-page">
    <p className="feature-kicker">BLOCKQUEST · {manage ? "EDITOR DESK" : "NEWSROOM"}</p>
    <h1>{manage ? "News Administration" : "Crypto Newsroom"}</h1>
    <p>{manage ? "Write, publish and manage articles." : "Curated blockchain and crypto updates from the BlockQuest team."}</p>
    {!manage && <LiveNews />}
    {isAdmin && !manage && <Link to="/news/manage"><LocalText>Open editor desk →</LocalText></Link>}
    {message && <p role="status">{message}</p>}
    {manage && <form className="news-editor" onSubmit={save}>
      <h2>{editing ? "Edit article" : "New article"}</h2>
      {["title", "summary", "body", "source"].map((field) => <label key={field}>
        {{ title: "Title", summary: "Summary", body: "Article text", source: "HTTPS source link (optional)" }[field]}
        {field === "body" || field === "summary"
          ? <textarea required maxLength={field === "body" ? 20000 : 400} value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
          : <input required={field === "title"} type={field === "source" ? "url" : "text"}
              maxLength={field === "title" ? 160 : 2000} value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })} />}
      </label>)}
      <label className="news-publish"><input type="checkbox" checked={form.published}
        onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Publish publicly</label>
      <button disabled={busy}>{editing ? "Save changes" : "Create article"}</button>
      {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }}>Cancel edit</button>}
    </form>}
    {!articles.length && <p>{manage ? "No articles yet." : "No published articles yet."}</p>}
    <div className="news-list">{articles.map((article) => <article className="feature-card" key={article.id}>
      <p className="feature-kicker">{article.published ? "Published" : "Draft"} {article.published_at && "· " + article.published_at.slice(0, 10)}</p>
      <h2>{article.title}</h2><p>{article.summary}</p>
      <div className="news-body">{article.body}</div>
      {article.source_url && <p><a href={article.source_url} target="_blank" rel="noreferrer"><LocalText>Read original source ↗</LocalText></a></p>}
      {manage && <div className="news-actions">
        <button onClick={() => { setEditing(article.id); setForm({ title: article.title, summary: article.summary,
          body: article.body, source: article.source_url || "", published: article.published }); window.scrollTo(0, 0); }}>Edit</button>
        <button disabled={busy} onClick={() => remove(article.id)}>Delete</button>
      </div>}
    </article>)}</div>
    {manage && <Link to="/news"><LocalText>Back to newsroom →</LocalText></Link>}
  </section>;
}
