import { LocalText } from "../language/LanguageContext";
import SocialLogin from "./SocialLogin";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "./auth-context";

/** A form that allows users to log into an existing account. */
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const onLogin = async (formData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    try {
      await login({ username, password });
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section className="auth-page">
      <h1><LocalText>Log in to your account</LocalText></h1>
      <form action={onLogin}>
        <label>
          Username
          <input type="text" name="username" required autoComplete="username" />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
          />
        </label>
        <button><LocalText>Login</LocalText></button>
        {error && <output>{error}</output>}
      </form>
      <SocialLogin />
      <Link to="/register"><LocalText>Need an account? Register here.</LocalText></Link>
    </section>
  );
}
