import request from "./apiClient";

export function getPenjualan(filter = "keseluruhan") {
  return request(`/penjualan?filter=${encodeURIComponent(filter)}`).then(
    (res) => res.data || [],
  );
}

export function addPenjualan(data) {
  return request("/penjualan", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getRingkasan(filter = "keseluruhan") {
  return request(`/ringkasan?filter=${encodeURIComponent(filter)}`).then(
    (res) => res.data || [],
  );
}
