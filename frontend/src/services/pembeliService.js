import request from "./apiClient";

export function getPembeli() {
  return request("/pembeli").then((res) => res.data || []);
}
