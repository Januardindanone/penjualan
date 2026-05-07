import { useState, useEffect } from "preact/hooks";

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

  // 🔥 ambil data pagination
  const fetchMore = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const data = await getBarang(offset, LIMIT);

      // tidak ada data lagi
      if (data.length < LIMIT) {
        setHasMore(false);
      }

      // merge + hindari duplikat
      setDataBarang((prev) => {
        const merged = [...prev, ...data];

        const map = new Map();

        for (const item of merged) {
          map.set(item.id, item);
        }

        return Array.from(map.values());
      });

      setOffset((prev) => prev + LIMIT);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 fuzzy search backend
  const searchBarang = async (keyword) => {
    const text = keyword.trim();

    // kembali ke mode pagination normal
    if (!text) {
      setOffset(0);
      setHasMore(true);
      setDataBarang([]);

      setLoading(true);

      try {
        const data = await getBarang(0, LIMIT);

        setDataBarang(data);

        if (data.length < LIMIT) {
          setHasMore(false);
        }

        setOffset(LIMIT);
      } finally {
        setLoading(false);
      }

      return;
    }

    // reset state search
    setOffset(0);
    setHasMore(false);
    setDataBarang([]);

    setLoading(true);

    try {
      // 🔥 fuzzy search ke backend
      const data = await getBarang(null, null, text);

      setDataBarang(data);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 load pertama
  useEffect(() => {
    fetchMore();
  }, []);

  // 🔥 reset setelah CRUD
  const resetData = async () => {
    setOffset(0);
    setHasMore(true);
    setDataBarang([]);

    setLoading(true);

    try {
      const data = await getBarang(0, LIMIT);

      setDataBarang(data);

      if (data.length < LIMIT) {
        setHasMore(false);
      }

      setOffset(LIMIT);

      window.dispatchEvent(new Event("refresh-barang"));
    } finally {
      setLoading(false);
    }
  };

  // 🔥 CRUD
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
    searchBarang,
    loading,
    hasMore,
    tambah,
    update,
    hapus,
  };
}
