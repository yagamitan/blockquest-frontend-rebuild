import { NavLink } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <header id="navbar">
      <NavLink id="brand" to="/">
        <p>YOUR LEARNING QUEST</p>
      </NavLink>
      <nav>
        {token ? (
          <>
            <span className="player-rank">
              <span aria-hidden="true">🧭</span>
              Explorer
            </span>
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
