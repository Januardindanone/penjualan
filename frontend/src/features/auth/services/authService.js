export function getToken() {
  return localStorage.getItem("token");
}

export function getRefreshToken() {
  return localStorage.getItem("refresh_token");
}

export function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

export function saveAuth(data) {
  localStorage.setItem("token", data.token);
  if (data.refresh_token) {
    localStorage.setItem("refresh_token", data.refresh_token);
  }
  localStorage.setItem("user", JSON.stringify(data.user));
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
}

export async function revokeRefreshToken() {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return;
  }

  try {
    await fetch(`${BASE_URL}/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        refresh_token: refreshToken,
      }),
    });
  } catch {
    // Local logout must still succeed when offline.
  }
}

// 🔥 decode JWT (tanpa library)
export function parseJwt(token) {
  try {
    const base64 = token.split(".")[1];
    const json = atob(base64);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

// 🔥 cek expired
export function isTokenExpired(token) {
  try {
    const decoded = parseJwt(token);
    if (!decoded?.exp) return true;

    const now = Date.now() / 1000;

    // 🔥 buffer 5 detik (anti telat logout)
    return decoded.exp < now + 5;
  } catch {
    return true;
  }
}
const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8002/api";
