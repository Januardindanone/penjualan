import { useState, useEffect } from "preact/hooks";

import {
  getHargaSpesial,
  addHargaSpesial,
  deleteHargaSpesial,
} from "../services/hargaSpesialService";

export default function HargaSpesialModal({ barang, onClose }) {
  const [data, setData] = useState([]);
  const [jumlah, setJumlah] = useState("");
  const [harga, setHarga] = useState("");

  const fetchData = async () => {
    const res = await getHargaSpesial(barang.server_id || barang.id);
    setData(res);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async () => {
    if (!jumlah || !harga) return;

    await addHargaSpesial(barang.server_id || barang.id, {
      jumlah_minimal: parseInt(jumlah),
      harga_total: parseInt(harga),
    });

    setJumlah("");
    setHarga("");
    fetchData();
  };

  const handleDelete = async (id) => {
    await deleteHargaSpesial(id);
    fetchData();
  };

  return (
    <div class="flex flex-col gap-3">
      {/* HEADER */}
      <div class="text-center">
        <h3 class="text-sm font-semibold text-gray-800">{barang.nama}</h3>
      </div>

      {/* LIST */}
      <div class="space-y-2 max-h-40 overflow-y-auto">
        {data.length === 0 && (
          <p class="text-xs text-gray-400 text-center py-3">
            Belum ada harga spesial
          </p>
        )}

        {data.map((item) => (
          <div
            key={item.id}
            class="flex justify-between items-center px-3 py-2 rounded-lg
                   bg-white/60 backdrop-blur border border-blue-100"
          >
            <div class="text-xs text-gray-700">
              <span class="font-medium">{item.jumlah_minimal} pcs</span>
              <span class="mx-1 text-gray-400">→</span>
              <span class="font-semibold text-blue-600">
                Rp {item.harga_total}
              </span>
            </div>

            <button
              onClick={() => handleDelete(item.id)}
              class="text-red-500 text-xs active:scale-90 transition"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div class="flex gap-2">
        <input
          type="number"
          placeholder="Jumlah"
          value={jumlah}
          onInput={(e) => setJumlah(e.target.value)}
          class="w-1/2 px-3 py-2 rounded-lg 
                 bg-white/60 backdrop-blur border border-blue-100
                 focus:bg-white/80 focus:border-blue-400 focus:ring-1 focus:ring-blue-200
                 outline-none text-sm"
        />

        <input
          type="number"
          placeholder="Harga total"
          value={harga}
          onInput={(e) => setHarga(e.target.value)}
          class="w-1/2 px-3 py-2 rounded-lg 
                 bg-white/60 backdrop-blur border border-blue-100
                 focus:bg-white/80 focus:border-blue-400 focus:ring-1 focus:ring-blue-200
                 outline-none text-sm"
        />
      </div>

      {/* ACTION */}
      <div class="flex justify-end gap-2 mt-2">
        <button
          onClick={onClose}
          class="px-4 py-2 rounded-2xl text-sm 
                 bg-gray-100 text-gray-600 border border-gray-200
                 active:scale-95 transition"
        >
          Tutup
        </button>

        <button
          onClick={handleAdd}
          class="px-4 py-2 rounded-2xl text-sm 
                 bg-blue-100 text-blue-600 border border-blue-200
                 active:scale-95 transition"
        >
          Tambah
        </button>
      </div>
    </div>
  );
}
