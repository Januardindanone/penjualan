import { getToken, logout } from "../services/authService";

export async function apiFetch(url, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  // 🔥 auto logout kalau token invalid
  if (res.status === 401) {
    logout();
    window.location.href = "/login";
    return;
  }

  return res.json();
}
