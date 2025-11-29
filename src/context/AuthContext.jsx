// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const LOCAL_KEY = "ocms_auth_user_local";
const SESSION_KEY = "ocms_auth_user_session";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load from session or local on startup
  useEffect(() => {
    const session = sessionStorage.getItem(SESSION_KEY);
    if (session) {
      setUser(JSON.parse(session));
      return;
    }
    const local = localStorage.getItem(LOCAL_KEY);
    if (local) {
      setUser(JSON.parse(local));
    }
  }, []);

  const login = (name, role, rememberMe = true) => {
    const newUser = { name, role };
    setUser(newUser);
    if (rememberMe) {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(newUser));
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      localStorage.removeItem(LOCAL_KEY);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(LOCAL_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
