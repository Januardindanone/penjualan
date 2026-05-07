import request from "./apiClient";

// 🔥 CREATE TRANSAKSI (tetap)
export function addPenjualan(data) {
  return request("/penjualan", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getDashboard(filter = "keseluruhan") {
  return request(`/dashboard?filter=${encodeURIComponent(filter)}`)
    .then((res) => {
      // 🔥 AMBIL DATA YANG BENAR
      return res?.data || {};
    })
    .catch((err) => {
      console.error("ERROR DASHBOARD:", err);

      return {
        ringkasan: {},
        penjualan: [],
        insight: {},
      };
    });
}
