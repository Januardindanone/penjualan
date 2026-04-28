import { useState, useEffect } from "preact/hooks";
import Button from "../../components/ui/Button";

import {
  getHargaSpesial,
  addHargaSpesial,
  deleteHargaSpesial,
} from "../../services/hargaSpesialService";

export default function HargaSpesialModal({ barang, onClose }) {
  const [data, setData] = useState([]);
  const [jumlah, setJumlah] = useState("");
  const [harga, setHarga] = useState("");

  const fetchData = async () => {
    const res = await getHargaSpesial(barang.id);
    setData(res);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async () => {
    if (!jumlah || !harga) return;

    await addHargaSpesial(barang.id, {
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
    <div className="w-full max-w-md">
      {/* 🔥 HEADER */}
      <h3 className="text-xl font-bold mb-4 text-center text-blue-700">
        Harga Spesial
      </h3>

      <p className="text-center text-gray-600 mb-4">{barang.nama}</p>

      {/* 🔥 LIST */}
      <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
        {data.length === 0 && (
          <p className="text-sm text-gray-400 text-center">
            Belum ada harga spesial
          </p>
        )}

        {data.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border rounded-lg px-3 py-2 bg-gray-50"
          >
            <span className="text-sm">
              {item.jumlah_minimal} pcs →{" "}
              <span className="font-semibold text-green-600">
                Rp {item.harga_total}
              </span>
            </span>

            <button
              onClick={() => handleDelete(item.id)}
              className="text-red-500 text-xs hover:underline"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      {/* 🔥 INPUT */}
      <div className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Jumlah"
          value={jumlah}
          onInput={(e) => setJumlah(e.target.value)}
          className="w-1/2 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="number"
          placeholder="Harga total"
          value={harga}
          onInput={(e) => setHarga(e.target.value)}
          className="w-1/2 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 🔥 BUTTON */}
      <div className="flex justify-between">
        <Button color="gray" onClick={onClose}>
          Tutup
        </Button>

        <Button onClick={handleAdd}>Tambah</Button>
      </div>
    </div>
  );
}
