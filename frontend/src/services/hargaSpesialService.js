import request from "./apiClient";

export function getHargaSpesial(id_barang) {
  return request(`/harga-spesial/${id_barang}`).then((res) => res.data || []);
}

export function addHargaSpesial(id_barang, data) {
  return request(`/harga-spesial/${id_barang}`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteHargaSpesial(id) {
  return request(`/harga-spesial/${id}`, {
    method: "DELETE",
  });
}
