import { h } from "preact";
import { useState, useEffect, useMemo } from "preact/hooks";
import Title from "../components/ui/Title";

import { getDashboard } from "../services/penjualanService";

const filters = ["Hari Ini", "7 Hari", "30 Hari", "Semua"];

export default function Penjualan() {
  const [activeFilter, setActiveFilter] = useState("Hari Ini");
  const [data, setData] = useState([]);
  const [ringkasan, setRingkasan] = useState({
    total_transaksi: 0,
    total_penjualan: 0,
    rata_rata: 0,
    total_item: 0,
  });
  const [insight, setInsight] = useState({
    terlaris: null,
    kurang_laku: null,
  });
  const [loading, setLoading] = useState(true);

  const filterMap = {
    "Hari Ini": "hari-ini",
    "7 Hari": "7-hari",
    "30 Hari": "30-hari",
    Semua: "keseluruhan",
  };

  useEffect(() => {
    setLoading(true);

    const backendFilter = filterMap[activeFilter] || "keseluruhan";

    getDashboard(backendFilter)
      .then((res) => {
        const payload = res?.data?.data || res;

        setRingkasan(payload.ringkasan || {});
        setData(Array.isArray(payload.penjualan) ? payload.penjualan : []);
        setInsight(payload.insight || {});
      })
      .catch((err) => {
        console.error(err);
        setData([]);
        setRingkasan({});
        setInsight({});
      })
      .finally(() => {
        setLoading(false);
      });
  }, [activeFilter]);

  // 🔥 DERIVED
  const totalItem = useMemo(() => {
    if (ringkasan?.total_item) return ringkasan.total_item;
    return data.reduce((a, b) => a + Number(b?.total_terjual || 0), 0);
  }, [data, ringkasan]);

  const avg = useMemo(() => {
    if (ringkasan?.rata_rata) return ringkasan.rata_rata;
    if (!ringkasan?.total_transaksi) return 0;

    return Math.round(
      (ringkasan.total_penjualan || 0) / (ringkasan.total_transaksi || 1),
    );
  }, [ringkasan]);

  const sorted = [...data].sort(
    (a, b) => (b.total_terjual || 0) - (a.total_terjual || 0),
  );

  const top = insight?.terlaris || sorted[0];
  const least = insight?.kurang_laku || sorted[sorted.length - 1];

  const max = sorted[0]?.total_terjual || 1;

  return (
    <div>
      <Title>Dashboard Penjualan</Title>

      <div class="px-4 py-4 space-y-5">
        {/* FILTER */}
        <div class="flex gap-2 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              class={`px-4 py-2 rounded-full text-sm ${
                activeFilter === f
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 shadow"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* SUMMARY */}
        <div class="grid grid-cols-2 gap-3">
          <Card
            title="Penjualan"
            value={`Rp ${num(ringkasan.total_penjualan)}`}
            highlight
          />
          <Card title="Transaksi" value={num(ringkasan.total_transaksi)} />
          <Card title="Rata-rata" value={`Rp ${num(avg)}`} />
          <Card title="Item Terjual" value={num(totalItem)} />
        </div>

        {/* INSIGHT */}
        <div class="grid grid-cols-2 gap-3">
          <Insight
            title="🔥 Terlaris"
            name={top?.nama_barang}
            value={top?.total_terjual}
          />
          <Insight
            title="⚠️ Kurang Laku"
            name={least?.nama_barang}
            value={least?.total_terjual}
          />
        </div>

        {/* DISTRIBUSI */}
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-sm font-semibold mb-3">Distribusi Penjualan</p>

          {loading ? (
            <p class="text-gray-400 text-sm">Memuat...</p>
          ) : (
            sorted.slice(0, 5).map((item) => {
              const percent = ((item.total_terjual || 0) / max) * 100;

              return (
                <div class="mb-3">
                  <div class="flex justify-between text-xs mb-1">
                    <span>{item.nama_barang}</span>
                    <span>{item.total_terjual}</span>
                  </div>
                  <div class="w-full h-2 bg-gray-100 rounded">
                    <div
                      class="h-2 bg-gray-900 rounded"
                      style={{ width: percent + "%" }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* LIST */}
        <div>
          <p class="text-sm font-semibold mb-2">Semua Barang</p>

          {loading ? (
            <p class="text-gray-400 text-sm">Memuat...</p>
          ) : data.length === 0 ? (
            <p class="text-gray-400 text-sm">Tidak ada data</p>
          ) : (
            <div class="space-y-2">
              {sorted.map((item, i) => (
                <div class="bg-white rounded-xl p-3 shadow-sm flex justify-between">
                  <div>
                    <p class="text-sm">{item.nama_barang}</p>
                    <p class="text-xs text-gray-400">#{i + 1}</p>
                  </div>
                  <p class="font-semibold">{item.total_terjual}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// UTIL
function num(n) {
  return Number(n ?? 0).toLocaleString();
}

// CARD
function Card({ title, value, highlight }) {
  return (
    <div
      class={`p-4 rounded-xl shadow-sm ${
        highlight ? "bg-green-50" : "bg-white"
      }`}
    >
      <p class="text-xs text-gray-400">{title}</p>
      <p class={`text-lg font-bold ${highlight ? "text-green-600" : ""}`}>
        {value}
      </p>
    </div>
  );
}

// INSIGHT
function Insight({ title, name, value }) {
  return (
    <div class="bg-white rounded-xl p-4 shadow-sm">
      <p class="text-xs text-gray-400">{title}</p>
      <p class="text-sm font-medium">{name || "-"}</p>
      <p class="text-xs text-gray-500">{value ? `Terjual ${value}` : "-"}</p>
    </div>
  );
}
