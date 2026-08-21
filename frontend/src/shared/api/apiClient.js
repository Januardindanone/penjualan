import {
  getRefreshToken,
  getToken,
  logout,
  saveAuth,
} from "@/features/auth/services/authService";

const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8002/api";

let refreshPromise = null;

function normalizeNumbers(obj) {
  if (Array.isArray(obj)) {
    return obj.map(normalizeNumbers);
  }

  if (obj !== null && typeof obj === "object") {
    const result = {};

    for (const key in obj) {
      result[key] = normalizeNumbers(obj[key]);
    }

    return result;
  }

  if (typeof obj === "string" && obj.trim() !== "" && !isNaN(obj)) {
    return obj.includes(".")
      ? Number.parseFloat(obj)
      : Number.parseInt(obj, 10);
  }

  return obj;
}

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return false;
  }

  if (!refreshPromise) {
    refreshPromise = fetch(`${BASE_URL}/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        refresh_token: refreshToken,
      }),
    })
      .then(async (res) => {
        const result = await res.json();

        if (!res.ok || result?.error) {
          throw new Error(result?.error || "Refresh token gagal");
        }

        saveAuth(result);
        window.dispatchEvent(new Event("auth-change"));
        return true;
      })
      .catch(() => {
        logout();
        window.dispatchEvent(new Event("auth-change"));
        return false;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

async function request(url, options = {}, retryOnUnauthorized = true) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(BASE_URL + url, {
    ...options,
    headers,
  });

  if (res.status === 401 && retryOnUnauthorized) {
    const refreshed = await refreshAccessToken();

    if (refreshed) {
      return request(url, options, false);
    }
  }

  let result = null;

  try {
    result = await res.json();
    result = normalizeNumbers(result);
  } catch (e) {
    console.error("RAW RESPONSE:", await res.text());
    throw new Error("Response tidak valid dari server");
  }
  if (!res.ok || result?.error) {
    if (res.status === 401) {
      logout();
      window.dispatchEvent(new Event("auth-change"));
    }

    throw new Error(result?.error || "Terjadi kesalahan");
  }

  return result;
}

export default request;
