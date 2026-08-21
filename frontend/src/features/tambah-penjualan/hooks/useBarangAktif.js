import { useState } from "preact/hooks";

import hitungTotal from "../utils/hitungTotal";

import { getHargaSpesial } from "@/features/barang/services/hargaSpesialService";

export function useBarangAktif() {
  const [barangAktif, setBarangAktif] = useState(null);

  const [jumlah, setJumlah] = useState(1);

  const [hargaSatuan, setHargaSatuan] = useState(0);

  const [hargaSpesial, setHargaSpesial] = useState(null);

  const pilihBarang = async (item) => {
    setBarangAktif(item);

    setHargaSatuan(item.harga);

    setJumlah(1);

    try {
      const res = await getHargaSpesial(item.server_id || item.id);

      setHargaSpesial(res);
    } catch {
      setHargaSpesial(null);
    }
  };

  const resetBarangAktif = () => {
    setBarangAktif(null);

    setJumlah(1);

    setHargaSpesial(null);
  };

  const getTotalBarangAktif = () =>
    hitungTotal({
      barangAktif,
      hargaSpesial,
      hargaSatuan,
      jumlah,
    });

  return {
    barangAktif,
    setBarangAktif,

    jumlah,
    setJumlah,

    hargaSatuan,

    hargaSpesial,

    pilihBarang,

    resetBarangAktif,

    hitungTotal: getTotalBarangAktif,
  };
}
