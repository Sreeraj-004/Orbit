
import { useState, useEffect } from "react";

import Login from "./components/Login";
import Shell from "./components/Shell";
import CacheTrigger from "./components/CacheTrigger";
import CacheCheck from "./components/CacheCheck";
import CacheStatus from "./components/CacheStatus";

import {
  startCacheMonitoring,
  stopCacheMonitoring
} from "./utils/cacheManager";

import { buildProfile } from "./data";

const STORAGE_KEY = "five9.user";

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    startCacheMonitoring();

    return () => {
      stopCacheMonitoring();
    };
  }, []);

  const path = window.location.pathname;

  if (path === "/api/cache/check") {
    return <CacheCheck />;
  }

  if (path === "/api/cache/fill" || path === "/generate-cache") {
    return <CacheTrigger />;
  }

  if (path === "/api/cache/status") {
    return <CacheStatus />;
  }

  function login(username) {
    const profile = buildProfile(username);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setUser(profile);
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  if (!user) {
    return <Login onLogin={login} />;
  }

  return <Shell user={user} onLogout={logout} />;
}
