import { NavLink } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, logout } = useAuth();
  const xp = 50;
  const nextLevelXp = 250;
  const xpPercent = (xp / nextLevelXp) * 100;

  return (
    <header id="navbar">
      {token ? (
        <div className="player-status">
          <span className="player-level">Lv. 1</span>
          <span className="player-rank">Explorer</span>
          <div className="player-xp">
            <div className="player-xp__labels">
              <span>Quest XP</span>
              <strong>{xp} / {nextLevelXp} XP</strong>
            </div>
            <div
              className="player-xp__track"
              role="progressbar"
              aria-label="Experience points toward the next level"
              aria-valuenow={xp}
              aria-valuemin={0}
              aria-valuemax={nextLevelXp}
            >
              <span style={{ width: `${xpPercent}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <NavLink className="navbar-brand" to="/">BlockQuest</NavLink>
      )}
      <nav>
        {token ? (
          <>
            <div className="player-tools">
              <span className="player-profile" title="Profile coming soon">
                <span className="player-profile__avatar" aria-hidden="true">
                  👤
                </span>
                Explorer
                <span aria-hidden="true">⌄</span>
              </span>
              <span
                className="player-tool"
                role="img"
                aria-label="Notifications coming soon"
              >
                🔔
              </span>
              <span
                className="player-tool"
                role="img"
                aria-label="Settings coming soon"
              >
                ⚙
              </span>
            </div>
            <button onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
