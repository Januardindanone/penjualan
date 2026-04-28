const BASE_URL = "http://localhost:8001/api";

async function request(url, options = {}) {
  const res = await fetch(BASE_URL + url, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  const result = await res.json();

  if (!res.ok || result.status !== "success") {
    throw new Error(result.message || "Request gagal");
  }

  return result;
}

export default request;
