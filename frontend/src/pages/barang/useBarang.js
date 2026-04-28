import { useState, useEffect } from "preact/hooks";
import { useRef } from "preact/hooks";
import {
  getBarang,
  addBarang,
  updateBarang,
  deleteBarang,
} from "../../services/barangService";

export function useBarang() {
  const [dataBarang, setDataBarang] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const LIMIT = 25;

  // 🔥 ambil data (append, bukan replace)
  const fetchMore = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    const data = await getBarang(offset, LIMIT);

    if (data.length < LIMIT) {
      setHasMore(false);
    }
    setDataBarang((prev) => {
      const merged = [...prev, ...data];

      const map = new Map();

      for (const item of merged) {
        map.set(item.id, item);
      }

      return Array.from(map.values());
    });
    setOffset((prev) => prev + LIMIT);

    setLoading(false);
  };

  // 🔥 load pertama
  useEffect(() => {
    fetchMore();
  }, []);

  // 🔥 reset (dipakai setelah tambah/update/hapus)
  const resetData = async () => {
    setOffset(0);
    setHasMore(true);
    setDataBarang([]);

    // ambil ulang dari awal
    const data = await getBarang(0, LIMIT);

    setDataBarang(data);
    setOffset(LIMIT);
  };

  // 🔥 CRUD tetap jalan
  const tambah = async (formData) => {
    await addBarang(formData);
    await resetData();
  };

  const update = async (id, formData) => {
    await updateBarang(id, formData);
    await resetData();
  };

  const hapus = async (id) => {
    await deleteBarang(id);
    await resetData();
  };
  return {
    dataBarang,
    fetchMore,
    loading,
    hasMore,
    tambah,
    update,
    hapus,
  };
}
