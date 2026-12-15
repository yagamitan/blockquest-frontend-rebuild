import { NavLink, Outlet } from "react-router";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="sidebar-brand" to="/">
          <img
            className="brand-logo"
            src="/images/blockquest-logo.gif"
            alt="BlockQuest"
          />
        </NavLink>

        <nav className="primary-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "selected" : ""}`
            }
          >
            <span>📚</span>
            <span>Learn</span>
          </NavLink>

          <div className="nav-divider" aria-hidden="true" />

          <div className="nav-link nav-link--soon" aria-disabled="true">
            <span>⚔️</span>
            <span>Challenges</span>
            <small>Coming soon</small>
          </div>

          <div className="nav-link nav-link--soon" aria-disabled="true">
            <span>🎯</span>
            <span>Practice</span>
            <small>Coming soon</small>
          </div>

          <div className="nav-link nav-link--soon" aria-disabled="true">
            <span>🏁</span>
            <span>Quests</span>
            <small>Coming soon</small>
          </div>

          <div className="nav-link nav-link--soon" aria-disabled="true">
            <span>🛍️</span>
            <span>Shop</span>
            <small>Coming soon</small>
          </div>

          <div className="nav-link nav-link--soon" aria-disabled="true">
            <span>👤</span>
            <span>Profile</span>
            <small>Coming soon</small>
          </div>
        </nav>

        <div className="sidebar-landmark" aria-hidden="true" />

        <div className="sidebar-note">
          <strong>Every expert starts with one block.</strong>
          <p>Keep your learning quest moving.</p>
        </div>
      </aside>

      <div className="main-column">
        <Navbar />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
