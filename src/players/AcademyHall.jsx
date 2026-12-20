import { LocalText } from "../language/LanguageContext";
import { useLanguage } from "../language/LanguageContext";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { Avatar } from "./Avatar";
import "./academy-hall.css";
import "./academy-fix.css";
import AcademyPulse from "./AcademyPulse";

const API = import.meta.env.VITE_API;
const channels = [
  ["lounge", "Grand Lounge", "Meet the academy"],
  ["learning", "Study Hall", "Discuss lessons"],
  ["markets", "Market Observatory", "Share research"],
  ["guilds", "Guild Corner", "Find teammates"],
];
export default function AcademyHall() {
  const { token } = useAuth();
  const { t } = useLanguage();
  const [tab, setTab] = useState("feed");
  const [channel, setChannel] = useState("lounge");
  const [posts, setPosts] = useState([]), [friends, setFriends] = useState([]);
  const [people, setPeople] = useState([]), [query, setQuery] = useState("");
  const [body, setBody] = useState(""), [error, setError] = useState("");
  const [busy, setBusy] = useState(false), [version, setVersion] = useState(0);
  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    const headers = { Authorization: "Bearer " + token };
    async function load(path) {
      const r = await fetch(API + "/academy" + path, { headers, signal: controller.signal });
      if (!r.ok) throw Error("Could not load the academy. Please try again.");
      return r.json();
    }
    setError("");
    Promise.all([load("/posts?channel=" + channel), load("/friends")])
      .then(([p, f]) => { setPosts(p); setFriends(f); })
      .catch(e => { if (e.name !== "AbortError") setError(e.message); });
    return () => controller.abort();
  }, [token, channel, version]);
  useEffect(() => {
    if (!token || query.trim().length < 2) { setPeople([]); return; }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(API + "/academy/people?q=" + encodeURIComponent(query.trim()), {
        headers: { Authorization: "Bearer " + token }, signal: controller.signal,
      }).then(r => { if (!r.ok) throw Error("Search failed."); return r.json(); })
        .then(setPeople).catch(e => { if (e.name !== "AbortError") setError(e.message); });
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, token, version]);
  async function action(path, data, method = "POST") {
    if (busy) return false;
    setBusy(true); setError("");
    try {
      const r = await fetch(API + "/academy" + path, {
        method, headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        ...(data ? { body: JSON.stringify(data) } : {}),
      });
      if (!r.ok) throw Error(await r.text() || "Action failed.");
      setVersion(v => v + 1);
      return true;
    } catch (e) { setError(e.message); return false; }
    finally { setBusy(false); }
  }
  async function publish(e) {
    e.preventDefault();
    if (await action("/posts", { channel, body })) setBody("");
  }
  function personRow(p) {
    return <div className="academy-person" key={p.id}>
      <Avatar player={p} /><strong>{p.username}</strong>
      {p.relationship === "none" && <button disabled={busy} onClick={() => action("/friends/" + p.id, { action: "request" })}>{t("Add friend")}</button>}
      {p.relationship === "sent" && <button disabled={busy} onClick={() => action("/friends/" + p.id, { action: "remove" })}>{t("Cancel request")}</button>}
      {p.relationship === "received" && <><button disabled={busy} onClick={() => action("/friends/" + p.id, { action: "accept" })}>{t("Accept")}</button>
        <button className="academy-quiet" disabled={busy} onClick={() => action("/friends/" + p.id, { action: "remove" })}>{t("Decline")}</button></>}
      {p.relationship === "friends" && <><span className="academy-friend-tag"><LocalText>Connected</LocalText></span>
        <button className="academy-quiet" disabled={busy} onClick={() => action("/friends/" + p.id, { action: "remove" })}>{t("Remove")}</button></>}
    </div>;
  }
  return <section className="academy-hall">
    <header className="academy-hero">
      <div><p className="academy-kicker"><LocalText>BLOCKQUEST · SOCIAL DISTRICT</LocalText></p>
        <h1>{t("Academy Hall")}</h1><p><LocalText>Meet fellow explorers, exchange discoveries and build your guild.</LocalText></p></div>
      <span className="academy-crest" aria-hidden="true">✧</span>
    </header>
    <AcademyPulse/>
    {!token ? <div className="academy-welcome">
      <h2>{t("Explore the academy")}</h2>
      <p>{t("Sign in to join discussions, share discoveries and connect with explorers.")}</p>
      <Link className="academy-login" to="/login"><LocalText>Log in</LocalText></Link>
      <div className="academy-preview-grid">{channels.map(([key,title,description],i)=>
        <article className="academy-preview-card" key={key}><span aria-hidden="true">{["✦","◈","◎","⚑"][i]}</span>
          <h3>{t(title)}</h3><p>{t(description)}</p></article>)}</div>
    </div> : <>
      <div className="academy-tabs" role="tablist" aria-label="Academy sections">
        {[["feed", "Community feed"], ["friends", "Friends & requests"]].map(([key, label]) =>
          <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>{t(label)}</button>)}
      </div>
      {error && <p className="academy-error" role="alert">{error}</p>}
      {tab === "feed" ? <div className="academy-grid">
        <aside className="academy-channels"><h2><LocalText>Channels</LocalText></h2>
          {channels.map(([key, title, description]) => <button key={key} aria-pressed={channel === key}
            onClick={() => { setChannel(key); setBody(""); }}><strong>{t(title)}</strong><small>{t(description)}</small></button>)}
        </aside>
        <div className="academy-feed">
          <h2>{t(channels.find(c => c[0] === channel)[1])}</h2>
          <form onSubmit={publish} className="academy-compose">
            <label htmlFor="academy-post"><LocalText>Share with the academy</LocalText></label>
            <textarea id="academy-post" value={body} maxLength={800} onChange={e => setBody(e.target.value)}
              placeholder={t("Ask a question or share a discovery…")} required />
            <div><small>{body.length}/800</small><button disabled={busy || !body.trim()}>{t("Publish post")}</button></div>
          </form>
          {!posts.length && <p className="academy-empty"><LocalText>This channel is quiet. Start the conversation.</LocalText></p>}
          {posts.map(p => <article className="academy-post" key={p.id}>
            <div className="academy-post-head"><Avatar player={p} /><strong>{p.username}</strong>
              <time>{new Date(p.created_at).toLocaleDateString()}</time></div>
            <p>{p.body}</p><button className="academy-quiet" disabled={busy}
              aria-pressed={p.liked} onClick={() => action("/posts/" + p.id + "/like", { liked: !p.liked })}>
              {p.liked ? "♥" : "♡"} {p.likes}</button>
          </article>)}
        </div>
      </div> : <div className="academy-friends">
        <h2>{t("Find explorers")}</h2>
        <label htmlFor="academy-search"><LocalText>Search by username</LocalText></label>
        <input id="academy-search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t("Enter at least 2 characters")} />
        {query.trim().length >= 2 && (people.length ? people.map(personRow) : <p><LocalText>No matching explorers found yet.</LocalText></p>)}
        <h2>{t("Requests & connections")}</h2>
        {friends.length ? friends.map(personRow) : <p><LocalText>No connections yet. Search for an explorer to send a request.</LocalText></p>}
      </div>}
    </>}
  </section>;
}
