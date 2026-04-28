import request from "./apiClient";

export function getBarang() {
  return request("/barang").then((res) => res.data || []);
}

export function addBarang(data) {
  return request("/barang", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateBarang(id, data) {
  return request(`/barang/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteBarang(id) {
  return request(`/barang/${id}`, {
    method: "DELETE",
  });
}
