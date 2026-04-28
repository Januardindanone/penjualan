const BASE_URL = "http://localhost:8000/api";

async function request(url, options = {}) {
  const res = await fetch(BASE_URL + url, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  const result = await res.json();

  if (!res.ok || result.success === false) {
    throw new Error(result.message || "Request gagal");
  }

  return result;
}

export default request;
