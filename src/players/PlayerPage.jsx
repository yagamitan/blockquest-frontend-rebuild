import { LocalText } from "../language/LanguageContext";
import ExplorerFigure from "./ExplorerFigure";
import { Avatar, AvatarPicker } from "./Avatar";
import UsernameForm from "./UsernameForm";
import "./relic-motion.css";
import { getTitle, titles } from "./titles";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/auth-context";

const API = import.meta.env.VITE_API;

function honorTier(xp) {
  return xp >= 5000 ? "legend" : xp >= 2000 ? "epic" : xp >= 750 ? "rare" : xp >= 200 ? "uncommon" : "rookie";
}

export default function PlayerPage({ leaderboard = false }) {
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    setData(null);
    setError("");
    fetch(`${API}/users/${leaderboard ? "leaderboard" : "me"}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    }).then((response) => {
      if (response.status === 401) throw new Error("Please log in again.");
      if (!response.ok) throw new Error("Could not load player data.");
      return response.json();
    }).then(result => {
      if (leaderboard) { if (!Array.isArray(result)) throw new Error("Invalid leaderboard data."); setData(result); }
      else { if (!result || !result.username) throw new Error("Invalid profile data."); setData({...result, equipped: Array.isArray(result.equipped) ? result.equipped : []}); }
    }).catch((failure) => {
      if (failure.name !== "AbortError") setError(failure.message === "Failed to fetch" ? "Could not connect to the server. Please try again." : failure.message);
    });
    return () => controller.abort();
  }, [token, leaderboard]);

  return (
    <section className="player-page">
      <p className="player-page__eyebrow"><LocalText>BLOCKQUEST · PLAYER HALL</LocalText></p>
      <h1>{leaderboard ? "Leaderboard" : "Explorer Profile"}</h1>
      <p>{leaderboard ? "See how explorers rank by completed lessons." : "Your learning progress and explorer rank."}</p>
      {!token ? <p><Link to="/login"><LocalText>Log in</LocalText></Link> to view this page.</p> :
        error ? <p role="alert">{error} <Link to="/login"><LocalText>Log in</LocalText></Link></p> :
        !data ? <p><LocalText>Loading player data...</LocalText></p> :
        leaderboard ? (
          <ol className="player-board">
            {data.map((player) => (
              <li key={player.username}>
                <strong>#{player.rank}</strong><ExplorerFigure player={player.rpg} className="figure-mini"/><Avatar player={player} size="medium"/><span>{player.username}<small className="honor-title" data-tier={honorTier(player.xp)}>{getTitle(player.xp)}</small></span><b>{player.xp} XP</b>
              </li>
            ))}
          </ol>
        ) : (
          <div className={"player-stats " + (data.equipped?.map((item) => item.item_key).join(" ") || "")}>
            <h2>{data.username}</h2>
            <ExplorerFigure player={data.rpg} className="profile-figure"/>
            <p><Link to="/world"><LocalText>Customize your explorer →</LocalText></Link></p>
            <AvatarPicker player={data} token={token} onUpdate={(avatar) => setData({ ...data, ...avatar })} />
            {data.is_admin && <p><Link to="/news/manage"><LocalText>Open news administration →</LocalText></Link></p>}
            <p>Title <strong className="honor-title" data-tier={honorTier(data.xp)}>{getTitle(data.xp)}</strong></p>
            <p>Rank <strong>#{data.rank}</strong></p>
            <p>Experience <strong>{data.xp} XP</strong></p>
            <p>Lessons completed <strong>{data.completed}</strong></p>
            <UsernameForm token={token} username={data.username} onUpdate={(username) => setData({ ...data, username })} />
            <h3><LocalText>Title Collection</LocalText></h3>
            <div className="title-collection">
              {titles.map((title) => (
                <div key={title.name} className={data.xp < title.xp ? "title-locked" : ""}>
                  <strong className="honor-title" data-tier={honorTier(title.xp)}>{title.name}</strong><small>{title.xp} XP</small>
                </div>
              ))}
            </div>
          </div>
        )}
      <Link to="/"><LocalText>← Back to Main Quest</LocalText></Link>
    </section>
  );
}
