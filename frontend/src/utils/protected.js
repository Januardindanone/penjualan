import { getToken } from "../services/authService";

export function requireAuth() {
  const token = getToken();

  if (!token) {
    window.location.href = "/login";
  }
}
