import { useState, useRef, useEffect } from "preact/hooks";
import { getBarang } from "@/features/barang/services/barangService";
import { useBarang } from "@/features/barang/hooks/useBarang";
import { useToast } from "@/shared/hooks/useToast";
import { listen } from "@/shared/utils/eventBus";
import { useBarangAktif } from "./useBarangAktif";
import { useBarangSearch } from "./useBarangSearch";
import { usePembeli } from "./usePembeli";
import { useKeranjang } from "./useKeranjang";
import { useSimpanPenjualan } from "./useSimpanPenjualan";
export function useTambahPenjualan() {
  const [utang, setUtang] = useState(false);
  const [jumlahBayar, setJumlahBayar] = useState("");
  const inputRef = useRef();
  const { toast, showToast, hideToast } = useToast();
  const { masterBarang } = useBarang();
  const {
    barangAktif,
    setBarangAktif,
    jumlah,
    setJumlah,
    hargaSatuan,
    pilihBarang,
    hitungTotal,
    resetBarangAktif,
  } = useBarangAktif();
  const {
    dataBarang,
    tambahBarang: tambahKeKeranjang,
    hapusBarang,
    resetKeranjang,
  } = useKeranjang();
  const {
    namaPembeli,
    setNamaPembeli,
    pembeliList,
    selectedPembeliId,
    setSelectedPembeliId,
    filteredPembeli,
    dropdownPembeliVisible,
    setDropdownPembeliVisible,
    pilihPembeli,
    resetPembeli,
  } = usePembeli();
  const { keyword, setKeyword, dropdown, dropdownLoading, resetSearch } =
    useBarangSearch(masterBarang, dataBarang);
  const focusInput = () => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };
  const tambahBarang = () => {
    if (!barangAktif) return;
    tambahKeKeranjang({
      id: barangAktif.id,
      server_id: barangAktif.server_id,
      nama: barangAktif.nama,
      harga: hargaSatuan,
      jumlah,
      total: hitungTotal(),
    });
    resetBarangAktif();
    resetSearch();
    focusInput();
  };
  const totalKeseluruhan =
    dataBarang.reduce((sum, item) => sum + item.total, 0) + hitungTotal();
  const { simpanPenjualan } = useSimpanPenjualan({
    dataBarang,
    barangAktif,
    hargaSatuan,
    jumlah,
    hitungTotal,
    namaPembeli,
    selectedPembeliId,
    totalKeseluruhan,
    utang,
    jumlahBayar,
    showToast,
    resetKeranjang,
    resetBarangAktif,
    resetSearch,
    resetPembeli,
    setUtang,
    setJumlahBayar,
  });
  return {
    namaPembeli,
    setNamaPembeli,
    pembeliList,
    selectedPembeliId,
    setSelectedPembeliId,
    filteredPembeli,
    dropdownPembeliVisible,
    setDropdownPembeliVisible,
    pilihPembeli,
    keyword,
    setKeyword,
    dropdown,
    dropdownLoading,
    pilihBarang,
    barangAktif,
    setBarangAktif,
    jumlah,
    setJumlah,
    hargaSatuan,
    hitungTotal,
    tambahBarang,
    dataBarang,
    hapusBarang,
    totalKeseluruhan,
    utang,
    setUtang,
    jumlahBayar,
    setJumlahBayar,
    simpanPenjualan,
    inputRef,
    toast,
    hideToast,
  };
}
