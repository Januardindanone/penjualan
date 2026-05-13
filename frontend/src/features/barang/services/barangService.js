import request from "@/shared/services/apiClient";

export function getBarang(offset = null, limit = null, search = "") {
  const params = new URLSearchParams();

  if (offset !== null) {
    params.append("offset", offset);
  }

  if (limit !== null) {
    params.append("limit", limit);
  }

  if (search.trim()) {
    params.append("search", search.trim());
  }

  const query = params.toString();

  const url = query ? `/barang?${query}` : "/barang";

  return request(url).then((res) => res.data || []);
}

export function addBarang(data) {
  return request("/barang", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateBarang(id, data) {
  return request(`/update-barang/${id}`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteBarang(id) {
  return request(`/delete-barang/${id}`, {
    method: "POST",
  });
}
