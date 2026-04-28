import { useState, useEffect } from "preact/hooks";
import {
  getBarang,
  addBarang,
  updateBarang,
  deleteBarang,
} from "../../services/barangService";

export function useBarang() {
  const [dataBarang, setDataBarang] = useState([]);

  const fetchData = async () => {
    const data = await getBarang();
    setDataBarang(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const tambah = async (formData) => {
    await addBarang(formData);
    fetchData();
  };

  const update = async (id, formData) => {
    await updateBarang(id, formData);
    fetchData();
  };

  const hapus = async (id) => {
    await deleteBarang(id);
    fetchData();
  };

  return { dataBarang, tambah, update, hapus };
}
