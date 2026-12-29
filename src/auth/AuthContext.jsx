import { useCallback, useEffect, useState } from "react";

const API = import.meta.env.VITE_API;

import { AuthContext } from "./auth-context";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getItem("token"));

  const [isAdmin, setIsAdmin] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  useEffect(() => {
    setIsAdmin(false);
    if (!token) return;
    const controller = new AbortController();
    fetch(API + "/users/me", { headers: { Authorization: "Bearer " + token }, signal: controller.signal })
      .then(async (response) => {
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          setSessionExpired(true);
          setToken(null);
          return;
        }
        if (response.ok) {
          const user = await response.json();
          if (!controller.signal.aborted) setIsAdmin(Boolean(user?.is_admin));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [token]);
  useEffect(() => {
    if (token) {
      sessionStorage.setItem("token", token);
    } else {
      sessionStorage.removeItem("token");
    }
  }, [token]);

  const register = async (credentials) => {
    const response = await fetch(API + "/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const result = await response.text();
    if (!response.ok) throw Error(result);
    setSessionExpired(false);
    setToken(result);
  };

  const login = async (credentials) => {
    const response = await fetch(API + "/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const result = await response.text();
    if (!response.ok) throw Error(result);
    setSessionExpired(false);
    setToken(result);
  };

  const exchangeCode = useCallback(async (code) => {
    const response = await fetch(API + "/auth/exchange", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const result = await response.text();
    if (!response.ok) throw Error(result);
    setSessionExpired(false);
    setToken(result);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    sessionStorage.removeItem("token");
  }, []);

  const value = { token, isAdmin, sessionExpired, register, login, logout, exchangeCode };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
