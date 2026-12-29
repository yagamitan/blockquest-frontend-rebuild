import { LanguagePicker } from "../language/LanguageContext";
import { useLanguage } from "../language/language-hooks";
import { Avatar } from "../players/Avatar";
import { getTitle } from "../players/titles";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { useAuth } from "../auth/auth-context";

const API = import.meta.env.VITE_API;
const XP_PER_LESSON = 100;
const XP_PER_LEVEL = 250;

export default function Navbar() {
  const { t } = useLanguage();
  const { token, logout, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const [completed, setCompleted] = useState(0);
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    let active = true;
    if (!token) {
      setCompleted(0);
      return;
    }
    async function loadProgress() {
      try {
        const response = await fetch(API + "/users/me", {
          headers: { Authorization: "Bearer " + token },
        });
        if (!response.ok) return;
        const data = await response.json();
        if (active) { setCompleted(data.completed); setPlayer(data); }
      } catch {
        if (active) setCompleted(0);
      }
    }
    loadProgress();
    window.addEventListener("blockquest-player-updated", loadProgress);
    return () => { active = false; window.removeEventListener("blockquest-player-updated", loadProgress); };
  }, [token, pathname]);

  const totalXp = completed * XP_PER_LESSON;
  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const levelXp = totalXp % XP_PER_LEVEL;
  const rank = getTitle(totalXp);

  return (
    <header id="navbar">
      <div className="player-status">
        <span className="player-level">Lv. {level}</span>
        <span className="player-rank">{rank}</span>
        <div className="player-xp">
          <div className="player-xp__track" role="progressbar"
            aria-label="Experience toward the next level"
            aria-valuenow={levelXp} aria-valuemin={0} aria-valuemax={XP_PER_LEVEL}>
            <span style={{ width: `${(levelXp / XP_PER_LEVEL) * 100}%` }} />
          </div>
          <strong>{levelXp} / {XP_PER_LEVEL} XP</strong>
        </div>
      </div>
      <LanguagePicker />
      <nav aria-label="Account">
        {token ? (
          <>
            <span className={"player-profile " + (player?.equipped?.map((item) => item.item_key).join(" ") || "")}><Avatar player={player} /> {player?.username || rank}</span>
            {isAdmin && <NavLink to="/admin">Admin Desk</NavLink>}
            <button onClick={logout}>{t("Log out")}</button>
          </>
        ) : (
          <>
            <NavLink to="/login">{t("Log in")}</NavLink>
            <NavLink to="/register">{t("Register")}</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
