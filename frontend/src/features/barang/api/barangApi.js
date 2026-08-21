import request from "@/shared/api/apiClient";

export async function fetchBarangDelta(since = 0, limit = 100) {
  return request(
    `/barang/sync?since=${encodeURIComponent(since)}&limit=${encodeURIComponent(
      limit
    )}`
  );
}

export async function pullBarangChanges(checkpoint = null, batchSize = 100) {
  return request("/barang/sync/pull", {
    method: "POST",
    body: JSON.stringify({
      checkpoint,
      batchSize,
    }),
  });
}

export async function pushBarangChanges(changeRows = []) {
  return request("/barang/sync/push", {
    method: "POST",
    body: JSON.stringify(changeRows),
  });
}

export async function createBarangRemote(data) {
  return request("/barang", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateBarangRemote(id, data) {
  return request(`/update-barang/${id}`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteBarangRemote(id) {
  return request(`/delete-barang/${id}`, {
    method: "POST",
  });
}
