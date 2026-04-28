import request from "./apiClient";

export function login(username, password) {
  return request("/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function getUser() {
  return request("/me");
}

export async function checkSession() {
  const res = await request("/me");
  return res.logged_in === true;
}
