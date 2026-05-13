import { useState, useEffect } from "preact/hooks";

import mergeBarang from "../utils/mergeBarang";

import {
  getBarang,
  addBarang,
  updateBarang,
  deleteBarang,
} from "../services/barangService";

const LIMIT = 25;

export function useBarang() {
  const [dataBarang, setDataBarang] = useState([]);
  const [offset, setOffset] = useState(0);

  const [loading, setLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);

  const [isSearching, setIsSearching] = useState(false);

  // 🔥 reset mode pagination
  const resetPagination = () => {
    setOffset(0);
    setHasMore(true);
    setDataBarang([]);
  };

  // 🔥 reset mode search
  const resetSearch = () => {
    setOffset(0);
    setHasMore(false);
    setDataBarang([]);
  };

  // 🔥 pagination / infinite scroll
  const fetchMore = async () => {
    // jangan fetch saat search aktif
    if (loading || !hasMore || isSearching) {
      return;
    }

    setLoading(true);

    try {
      const data = await getBarang(offset, LIMIT);

      // data habis
      if (data.length < LIMIT) {
        setHasMore(false);
      }

      // merge tanpa duplikat
      setDataBarang((prev) => mergeBarang(prev, data));

      setOffset((prev) => prev + LIMIT);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 search barang
  const searchBarang = async (keyword) => {
    const text = keyword.trim();

    // kembali ke mode pagination normal
    if (!text) {
      setIsSearching(false);

      resetPagination();

      return;
    }

    setIsSearching(true);

    // search tidak pakai pagination
    resetSearch();

    setLoading(true);

    try {
      const data = await getBarang(null, null, text);

      setDataBarang(data);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 fetch awal saat mode normal
  useEffect(() => {
    if (!isSearching) {
      fetchMore();
    }
  }, [isSearching]);

  // 🔥 refresh setelah CRUD
  const refreshBarang = async () => {
    setIsSearching(false);

    resetPagination();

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

    await refreshBarang();
  };

  const update = async (id, formData) => {
    await updateBarang(id, formData);

    await refreshBarang();
  };

  const hapus = async (id) => {
    await deleteBarang(id);

    await refreshBarang();
  };

  return {
    dataBarang,

    loading,

    hasMore,

    fetchMore,

    searchBarang,

    tambah,

    update,

    hapus,
  };
}
