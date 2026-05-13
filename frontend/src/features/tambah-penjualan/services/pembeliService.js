import request from "@/shared/services/apiClient";

export function getPembeli() {
  return request("/pembeli").then((res) => res.data || []);
}
