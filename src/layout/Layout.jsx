import { useLanguage } from "../language/language-hooks";
import "./navigation-groups.css";
import "./nav-polish.css";
import RouteErrorBoundary from "./RouteErrorBoundary";
import "../players/about.css";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Suspense, useEffect, useState } from "react";
import { useAuth } from "../auth/auth-context";
import GuestNotice from "./GuestNotice";
import Navbar from "./Navbar";

const icons = {
  Academy: "M3 9l9-5 9 5-9 5z M6 12v5c4 3 8 3 12 0v-5 M21 9v7",
  Learn: "M3 5c4-1 7 0 9 2 2-2 5-3 9-2v13c-4-1-7 0-9 2-2-2-5-3-9-2z M12 7v13",
  Challenges: "M4 3l14 14 M15 4l5 1-1 5 M3 18l3 3 M20 3L6 17 M4 5l5-1 M15 18l4 3",
  Practice: "M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l9-9 M17 3h4v4",
  Quests: "M5 21V4 M5 5c6-5 9 5 15 0v10c-6 5-9-5-15 0",
  Shop: "M4 9h16l-2 11H6z M8 9l4-6 4 6",
  Leaderboard: "M8 21h8 M12 17v4 M7 3h10v6c0 4-2 7-5 7s-5-3-5-7z M7 5H3v3c0 3 2 5 5 5 M17 5h4v3c0 3-2 5-5 5",
  Arena: "M12 2l9 5-2 10-7 5-7-5-2-10z M8 8l8 8 M16 8l-8 8",
  World: "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10",
  Membership: "M3 8l4 4 5-8 5 8 4-4-2 11H5z M6 22h12",
  News: "M4 4h16v16H4z M7 8h10 M7 12h10 M7 16h6",
  Arcade: "M7 7h10c3 0 4 4 5 9s-3 5-6 1H8c-3 4-7 4-6-1s2-9 5-9z M7 10v5 M5 12h4 M15 12h1 M18 14h1",
  About: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v6 M12 7v1",
  Contact: "M3 6h18v12H3z M3 7l9 7 9-7",
  Profile: "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21c0-5 3-8 8-8s8 3 8 8",
};

function NavIcon({ name }) {
  return (
    <svg className="nav-icon" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

export default function Layout() {
  const { t } = useLanguage();
  const { pathname, hash } = useLocation();
  const { token, sessionExpired } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setMenuOpen(false); }, [pathname, hash]);
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const scroll = () => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return false;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    };
    if (scroll()) return;
    const observer = new MutationObserver(() => { if (scroll()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 5000);
    return () => { observer.disconnect(); window.clearTimeout(timeout); };
  }, [pathname, hash]);
  const selected = href => href.includes("#")
    ? pathname === "/" && hash === href.slice(1)
    : pathname === href && (href !== "/" || !hash);
  return (
    <div className={pathname === "/" ? "app-shell" : "app-shell app-shell--inner"}>
      <aside className="sidebar">
        <NavLink className="sidebar-brand" to="/">
          <img className="brand-logo" src="/images/blockquest-logo.gif" alt="" />
          <span className="brand-mark">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 3 41 9v19c0 8-10 14-17 18C17 42 7 36 7 28V9z" fill="#0a3540" stroke="currentColor" strokeWidth="2" />
              <path d="M24 7 37 12v15c0 6-7 12-13 15-6-3-13-9-13-15V12z" fill="none" stroke="currentColor" />
              <text x="24" y="32" textAnchor="middle" fill="currentColor" fontFamily="Georgia" fontSize="25" fontWeight="bold">B</text>
            </svg>
            BlockQuest
          </span>
        </NavLink>
        <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{t("Menu")} <span aria-hidden="true">{menuOpen ? "−" : "+"}</span></button>
        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? "primary-nav--open" : ""}`} aria-label="Main navigation">
          {[
            { label: "Learning", items: [["Home", "/", "Learn"], ["Quest Map", "/quests", "Quests"], ["Lessons", "/#main-quest-title", "Learn"], ["Side Quests", "/#side-quests-title", "Challenges"], ["Practice", "/practice", "Practice"], ["Challenges", "/challenges", "Challenges"]] },
            { label: "World & Rewards", items: [["World", "/world", "World"], ["Arcade", "/arcade", "Arcade"], ["Shop", "/shop", "Shop"], ["Leaderboard", "/leaderboard", "Leaderboard"], ["Profile", "/profile", "Profile"], ["Membership", "/membership", "Membership"]] },
            { label: "Community", items: [["Academy", "/academy", "Academy"], ["News", "/news", "News"], ["About", "/about", "About"], ["Contact", "/contact", "Contact"]] }
          ].map(group => <div className="nav-group" key={group.label}>
            <span className="nav-group-label">{t(group.label)}</span>
            {group.items.map(([label, href, icon]) => <Link key={label} to={href} aria-current={selected(href) ? "page" : undefined} onClick={() => setMenuOpen(false)}
              className={"nav-link " + (selected(href) ? "selected" : "")}>
              <NavIcon name={icon} /><span>{t(label)}</span>
            </Link>)}
          </div>)}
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
          {sessionExpired && !token && <p className="guest-notice" role="status">{t("Your session expired. Please log in again.")} <Link to="/login">{t("Log in")}</Link></p>}{!token && !["/", "/login", "/register", "/auth/callback"].includes(pathname) && <GuestNotice />}<RouteErrorBoundary key={pathname}><Suspense fallback={<p role="status">Loading page…</p>}><Outlet /></Suspense></RouteErrorBoundary></main>
        <footer className="site-footer"><span>© {new Date().getFullYear()} JianZhuo Tan. All rights reserved.</span>
          <NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></footer>
      </div>
    </div>
  );
}

