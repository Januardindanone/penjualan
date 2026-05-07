import { useState, useEffect, useRef } from "preact/hooks";

import { getBarang } from "../../services/barangService";
import { getHargaSpesial } from "../../services/hargaSpesialService";
import { getPembeli } from "../../services/pembeliService";
import { addPenjualan } from "../../services/penjualanService";
import { getUser } from "../../services/authService";

export function useTambahPenjualan() {
  const [barangList, setBarangList] = useState([]);
  const [pembeliList, setPembeliList] = useState([]);

  const [dataBarang, setDataBarang] = useState([]);
  const [barangAktif, setBarangAktif] = useState(null);

  const [keyword, setKeyword] = useState("");
  const [dropdown, setDropdown] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);

  const [jumlah, setJumlah] = useState(1);
  const [hargaSatuan, setHargaSatuan] = useState(0);
  const [hargaSpesial, setHargaSpesial] = useState(null);

  const [namaPembeli, setNamaPembeli] = useState("");
  const [selectedPembeliId, setSelectedPembeliId] = useState(null);

  const [filteredPembeli, setFilteredPembeli] = useState([]);
  const [dropdownPembeliVisible, setDropdownPembeliVisible] = useState(false);

  const [utang, setUtang] = useState(false);
  const [jumlahBayar, setJumlahBayar] = useState("");

  const [toast, setToast] = useState(null);
  const showToast = (msg, type) =>
    setToast({
      message: msg,
      type,
    });

  const inputRef = useRef();

  const [idUser, setIdUser] = useState(null);

  const loadBarang = async () => {
    try {
      const data = await getBarang();
      setBarangList(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const user = getUser();

    setIdUser(user?.id || null);

    loadBarang();

    getPembeli().then(setPembeliList);

    // 🔥 refresh barang
    const handleRefreshBarang = () => {
      loadBarang();
    };

    window.addEventListener("refresh-barang", handleRefreshBarang);

    return () => {
      window.removeEventListener("refresh-barang", handleRefreshBarang);
    };
  }, []);

  // 🔥 fuzzy search barang backend
  useEffect(() => {
    const text = keyword.trim();

    // kosong
    if (!text) {
      setDropdown([]);
      return;
    }

    // minimal 2 karakter
    if (text.length < 2) {
      return;
    }

    const timeout = setTimeout(async () => {
      setDropdownLoading(true);

      try {
        // 🔥 fuzzy search backend
        const hasil = await getBarang(null, 10, text);

        // filter barang yang sudah dipilih
        const filtered = hasil.filter(
          (b) => !dataBarang.some((d) => d.id === b.id),
        );

        setDropdown(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setDropdownLoading(false);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword, dataBarang]);

  // 🔥 search pembeli
  useEffect(() => {
    if (selectedPembeliId !== null) return;

    if (!namaPembeli.trim()) {
      setFilteredPembeli([]);
      return;
    }

    const hasil = pembeliList.filter((p) =>
      p.nama.toLowerCase().includes(namaPembeli.toLowerCase()),
    );

    setFilteredPembeli(hasil);
  }, [namaPembeli, pembeliList]);

  const pilihPembeli = (item) => {
    setNamaPembeli(item.nama);
    setSelectedPembeliId(item.id);
    setDropdownPembeliVisible(false);
  };

  const pilihBarang = async (item) => {
    setBarangAktif(item);

    setHargaSatuan(item.harga);

    setJumlah(1);

    setKeyword("");

    setDropdown([]);

    try {
      const res = await getHargaSpesial(item.id);

      setHargaSpesial(res);
    } catch {
      setHargaSpesial(null);
    }
  };

  const hitungTotal = () => {
    if (!barangAktif) return 0;

    if (!hargaSpesial?.length) {
      return hargaSatuan * jumlah;
    }

    let sisa = jumlah;

    let total = 0;

    const paket = [...hargaSpesial].sort(
      (a, b) => b.jumlah_minimal - a.jumlah_minimal,
    );

    for (const p of paket) {
      while (sisa >= p.jumlah_minimal) {
        total += Number(p.harga_total);

        sisa -= Number(p.jumlah_minimal);
      }
    }

    return total + sisa * hargaSatuan;
  };

  const tambahBarang = () => {
    if (!barangAktif) return;

    setDataBarang((prev) => [
      ...prev,
      {
        id: barangAktif.id,
        nama: barangAktif.nama,
        harga: hargaSatuan,
        jumlah,
        total: hitungTotal(),
      },
    ]);

    setBarangAktif(null);

    setJumlah(1);

    setHargaSpesial(null);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const hapusBarang = (id) => {
    setDataBarang((prev) => prev.filter((b) => b.id !== id));
  };

  const totalKeseluruhan =
    dataBarang.reduce((s, b) => s + b.total, 0) + hitungTotal();

  const simpanPenjualan = async () => {
    if (dataBarang.length === 0 && !barangAktif) {
      showToast("Tambahkan minimal 1 barang!", "error");

      return;
    }

    const items = [
      ...dataBarang,

      ...(barangAktif
        ? [
            {
              id: barangAktif.id,
              nama: barangAktif.nama,
              harga: hargaSatuan,
              jumlah,
              total: hitungTotal(),
            },
          ]
        : []),
    ];

    const payload = {
      id_user: idUser,

      nama_pembeli: namaPembeli || null,

      id_pembeli: selectedPembeliId,

      barang: items,

      total: totalKeseluruhan,

      utang,

      jumlah_bayar: utang ? Number(jumlahBayar || 0) : totalKeseluruhan,
    };

    const res = await addPenjualan(payload);

    if (res.status == "success") {
      showToast("Berhasil menyimpan penjualan!", "success");

      setDataBarang([]);

      setBarangAktif(null);

      setNamaPembeli("");

      setSelectedPembeliId(null);

      setKeyword("");

      setDropdown([]);

      setJumlah(1);

      setUtang(false);

      setJumlahBayar(0);

      window.dispatchEvent(new Event("refresh-utang"));

      window.dispatchEvent(new Event("refresh-dashboard"));
    } else {
      showToast("Gagal menyimpan penjualan!", "error");
    }
  };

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
    setToast,
  };
}
