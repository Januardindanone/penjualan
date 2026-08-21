import { useEffect, useState } from "preact/hooks";

import mergeBarang from "../utils/mergeBarang";

import {
  getBarang,
  addBarang,
  updateBarang,
  deleteBarang,
  subscribeBarang,
} from "../services/barangService";

export function useBarang() {
  // MASTER DATA
  const [masterBarang, setMasterBarang] = useState([]);

  // DISPLAY DATA
  const [dataBarang, setDataBarang] = useState([]);

  const [loading, setLoading] = useState(true);

  // INITIAL LOAD
  const loadBarang = async () => {
    setLoading(true);

    try {
      const data = await getBarang();

      setMasterBarang(data);

      setDataBarang(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // LOAD FIRST TIME
  useEffect(() => {
    let unsubscribe = null;
    let canceled = false;

    loadBarang();

    subscribeBarang((data) => {
      if (canceled) {
        return;
      }

      setMasterBarang(data);
      setDataBarang(data);
      setLoading(false);
    }).then((cleanup) => {
      unsubscribe = cleanup;
    });

    return () => {
      canceled = true;
      unsubscribe?.();
    };
  }, []);

  // LOCAL SEARCH
  const searchBarang = (keyword = "") => {
    const text = keyword.trim().toLowerCase().replace(/\s/g, "");

    // RESET
    if (!text) {
      setDataBarang(masterBarang);

      return;
    }

    const filtered = masterBarang.filter((item) => {
      const nama = item.nama.toLowerCase().replace(/\s/g, "");

      return nama.includes(text);
    });

    setDataBarang(filtered);
  };

  // APPLY DELTA
  const applyDelta = (changes = []) => {
    // VALIDASI
    if (!changes.length) {
      return;
    }

    // MERGE DATA
    const merged = mergeBarang(masterBarang, changes);

    // UPDATE STATE
    setMasterBarang(merged);

    setDataBarang(merged);
  };

  // CREATE
  const tambah = async (formData) => {
    try {
      const res = await addBarang(formData);

      if (!res?.item) {
        return { success: false, error: "Gagal memproses data barang" };
      }

      applyDelta([res.item]);
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  // UPDATE
  const update = async (id, formData) => {
    try {
      const res = await updateBarang(id, formData);

      if (!res?.item) {
        return false;
      }

      applyDelta([res.item]);

      return true;
    } catch (err) {
      console.error(err);

      return false;
    }
  };

  // DELETE
  const hapus = async (id) => {
    try {
      const res = await deleteBarang(id);

      if (!res?.item) {
        return false;
      }

      applyDelta([res.item]);

      return true;
    } catch (err) {
      console.error(err);

      return false;
    }
  };

  return {
    dataBarang,
    masterBarang,

    loading,

    tambah,

    update,

    hapus,

    searchBarang,
  };
}
