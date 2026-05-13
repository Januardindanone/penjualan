import { useState, useRef, useEffect } from "preact/hooks";
import { getBarang } from "@/features/barang/services/barangService";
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
  const [barangList, setBarangList] = useState([]);
  const inputRef = useRef();
  const { toast, showToast, hideToast } = useToast();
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
    useBarangSearch(dataBarang);
  const loadBarang = async () => {
    try {
      const data = await getBarang();
      setBarangList(data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    loadBarang();
    return listen("refresh-barang", loadBarang);
  }, []);
  const focusInput = () => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };
  const tambahBarang = () => {
    if (!barangAktif) return;
    tambahKeKeranjang({
      id: barangAktif.id,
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
