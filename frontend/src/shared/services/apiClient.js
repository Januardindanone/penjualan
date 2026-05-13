import { getToken, logout } from "@/features/auth/services/authService";

const BASE_URL = "http://127.0.0.1:8002/api";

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

async function request(url, options = {}) {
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

  // // 🔥 HANDLE 401 DULU (INI KUNCI)
  // if (res.status === 401) {
  //   logout();
  //   window.location.href = "/";
  //   return;
  // }

  let result = null;

  try {
    result = await res.json();
    result = normalizeNumbers(result);
  } catch (e) {
    console.error("RAW RESPONSE:", await res.text());
    throw new Error("Response tidak valid dari server");
  }
  if (!res.ok || result?.error) {
    throw new Error(result?.error || "Terjadi kesalahan");
  }

  return result;
}

export default request;
