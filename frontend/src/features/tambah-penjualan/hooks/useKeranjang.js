import { useState } from "preact/hooks";

export function useKeranjang() {
  const [dataBarang, setDataBarang] = useState([]);

  const tambahBarang = (item) => {
    setDataBarang((prev) => [...prev, item]);
  };

  const hapusBarang = (id) => {
    setDataBarang((prev) => prev.filter((b) => b.id !== id));
  };

  const resetKeranjang = () => {
    setDataBarang([]);
  };

  return {
    dataBarang,

    tambahBarang,

    hapusBarang,

    resetKeranjang,
  };
}
