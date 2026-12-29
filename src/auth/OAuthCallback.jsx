import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "./auth-context";

export default function OAuthCallback() {
  const { exchangeCode } = useAuth();
  const navigate = useNavigate();
  const started = useRef(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const params = new URLSearchParams(window.location.hash.slice(1));
    const code = params.get("code");
    window.history.replaceState(null, "", window.location.pathname);
    if (!code) {
      setError("Sign-in failed or was cancelled. Please try again.");
      return;
    }
    exchangeCode(code).then(() => navigate("/", { replace: true }))
      .catch(() => setError("Sign-in expired. Please try again."));
  }, [exchangeCode, navigate]);

  return <section className="auth-page"><h1>Account sign-in</h1>
    {error ? <p role="alert">{error} <Link to="/login">Back to login</Link></p> : <p>Finishing sign-in...</p>}
  </section>;
}
