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
    <div>
      <h3 class="font-bold mb-2">{barang.nama}</h3>

      {data.map((item) => (
        <div key={item.id}>
          {item.jumlah_minimal} → {item.harga_total}
          <button onClick={() => handleDelete(item.id)}>Hapus</button>
        </div>
      ))}

      <input
        placeholder="Jumlah"
        value={jumlah}
        onInput={(e) => setJumlah(e.target.value)}
      />
      <input
        placeholder="Harga"
        value={harga}
        onInput={(e) => setHarga(e.target.value)}
      />

      <Button onClick={handleAdd}>Tambah</Button>
      <Button onClick={onClose}>Tutup</Button>
    </div>
  );
}
