import { h } from "preact";
import { useState, useEffect } from "preact/hooks";

import Table from "../components/ui/Table";

import { getPenjualan, getRingkasan } from "../services/penjualanService";

const filters = [
  "Hari Ini",
  "Kemarin",
  "Minggu Ini",
  "Bulan Ini",
  "Keseluruhan",
];

export default function Penjualan() {
  const [activeFilter, setActiveFilter] = useState("Hari Ini");
  const [data, setData] = useState([]);
  const [ringkasan, setRingkasan] = useState({
    total_transaksi: 0,
    total_penjualan: 0,
  });
  const [loading, setLoading] = useState(true);

  // Mapping nama filter ke query backend (sesuai model F3)
  const filterMap = {
    "Hari Ini": "hari-ini",
    Kemarin: "kemarin",
    "Minggu Ini": "minggu-ini",
    "Bulan Ini": "bulan-ini",
    Keseluruhan: "keseluruhan",
  };

  // Fetch data tiap kali filter berubah
  useEffect(() => {
    setLoading(true);
    const backendFilter = filterMap[activeFilter] || "keseluruhan";

    // Ambil ringkasan
    getRingkasan(backendFilter).then((res) => {
      setRingkasan(res);
    });

    // Ambil data penjualan
    getPenjualan(backendFilter).then((res) => {
      setData(res);
      setLoading(false);
    });
  }, [activeFilter]);

  // Kolom tabel
  const columns = [
    { key: "nama_barang", label: "Barang" },
    {
      key: "total_terjual",
      label: "Jumlah Terjual",
      render: (row) => <span class="text-center">{row.total_terjual}</span>,
    },
  ];

  return (
    <div class="min-h-screen">
      <h2 class="text-2xl font-bold mb-6 text-center text-blue-700 drop-shadow-sm">
        📊 Data Penjualan
      </h2>

      {/* Filter */}
      <div class="flex flex-wrap justify-center gap-3 mb-6">
        {filters.map((f) => (
          <button
            class={`px-4 py-2 rounded-full font-medium transition transform hover:scale-105 ${
              activeFilter === f
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-blue-600 border border-blue-300 hover:bg-blue-100"
            }`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Ringkasan */}
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-2xl p-5 shadow-md flex flex-col items-center transition transform hover:scale-105">
          <div class="text-blue-600 text-3xl mb-2">🧾</div>
          <div class="text-gray-500 text-sm">Transaksi</div>
          <div class="text-blue-700 font-bold text-xl">
            {ringkasan.total_transaksi}
          </div>
        </div>
        <div class="bg-white rounded-2xl p-5 shadow-md flex flex-col items-center transition transform hover:scale-105">
          <div class="text-yellow-600 text-3xl mb-2">💰</div>
          <div class="text-gray-500 text-sm">Penjualan</div>
          <div class="text-yellow-700 font-bold text-xl">
            Rp {ringkasan.total_penjualan?.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Tabel */}
      {loading ? (
        <div class="text-center text-gray-500">Memuat data...</div>
      ) : (
        <Table columns={columns} data={data} />
      )}
    </div>
  );
}
