import { LocalText } from "../language/LanguageContext";
import SocialLogin from "./SocialLogin";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "./auth-context";

/** A form that allows users to register for a new account */
export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const onRegister = async (formData) => {
    const username = formData.get("username").trim();
    const password = formData.get("password");
    try {
      await register({ username, password });
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section className="auth-page">
      <h1><LocalText>Register for an account</LocalText></h1>
      <form action={onRegister}>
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
            minLength={8}
            autoComplete="new-password"
          />
        </label>
        <button><LocalText>Register</LocalText></button>
        {error && <output>{error}</output>}
      </form>
      <SocialLogin />
      <Link to="/login"><LocalText>Already have an account? Log in here.</LocalText></Link>
    </section>
  );
}
