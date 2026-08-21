import request from "@/shared/api/apiClient";

export function getPembeli() {
  return request("/pembeli").then((res) => res.data || []);
}
