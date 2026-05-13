export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

export function saveAuth(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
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
