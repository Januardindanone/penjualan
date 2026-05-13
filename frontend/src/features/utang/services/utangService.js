import request from "@/shared/services/apiClient";

export function getUtang() {
  return request("/utang").then((res) => res.data || []);
}

export function addPembayaranUtang(data) {
  return request("/bayar-utang", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
