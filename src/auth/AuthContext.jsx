import { createContext, useCallback, useContext, useEffect, useState } from "react";

const API = import.meta.env.VITE_API;

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getItem("token"));

  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    setIsAdmin(false);
    if (!token) return;
    const controller = new AbortController();
    fetch(API + "/users/me", { headers: { Authorization: "Bearer " + token }, signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((user) => setIsAdmin(Boolean(user?.is_admin)))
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
    setToken(result);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    sessionStorage.removeItem("token");
  }, []);

  const value = { token, isAdmin, register, login, logout, exchangeCode };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
