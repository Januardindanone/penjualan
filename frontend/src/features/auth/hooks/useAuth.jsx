import { useState, useEffect } from "preact/hooks";
import {
  getToken,
  getUser,
  logout as doLogout,
  isTokenExpired,
  revokeRefreshToken,
} from "../services/authService";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true); // 🔥 penting

  const handleLogout = () => {
    revokeRefreshToken();
    doLogout();
    setUser(null);
    setIsLogin(false);
  };

  const checkAuth = () => {
    const token = getToken();

    // ❌ tidak ada token
    if (!token) {
      handleLogout();
      setLoading(false);
      return;
    }

    // ❌ expired
    if (isTokenExpired(token)) {
      handleLogout();
      setLoading(false);
      return;
    }

    // ✅ valid
    setUser(getUser());
    setIsLogin(true);
    setLoading(false);
  };

  useEffect(() => {
    // 🔥 pertama load
    checkAuth();

    // 🔥 1. balik tab
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        checkAuth();
      }
    };

    // 🔥 2. login / logout trigger manual
    const handleAuthChange = () => {
      setLoading(true);
      checkAuth();
    };

    // 🔥 3. sync antar tab
    const handleStorage = () => {
      checkAuth();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("auth-change", handleAuthChange);
    window.addEventListener("storage", handleStorage);

    // 🔥 4. interval (backup)
    const interval = setInterval(checkAuth, 5000);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("auth-change", handleAuthChange);
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  return {
    user,
    isLogin,
    loading,
    logout: () => {
      handleLogout();
      window.dispatchEvent(new Event("auth-change")); // 🔥 sync UI
    },
  };
}
