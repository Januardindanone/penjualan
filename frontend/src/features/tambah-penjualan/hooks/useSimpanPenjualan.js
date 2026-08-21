import { useRef } from "preact/hooks";
import { addPenjualan } from "@/features/penjualan/services/penjualanService";
import { getUser } from "@/features/auth/services/authService";
import { makeLocalId } from "@/shared/utils/id";
import { emit } from "@/shared/utils/eventBus";
export function useSimpanPenjualan({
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
}) {
  const savingRef = useRef(false);

  const simpanPenjualan = async () => {
    if (savingRef.current) {
      return;
    }

    if (dataBarang.length === 0 && !barangAktif) {
      showToast("Tambahkan minimal 1 barang!", "error");
      return;
    }
    const items = [
      ...dataBarang,
      ...(barangAktif
        ? [
            {
              id: barangAktif.server_id || barangAktif.id,
              nama: barangAktif.nama,
              harga: hargaSatuan,
              jumlah,
              total: hitungTotal(),
            },
          ]
        : []),
    ].map((item) => ({
      ...item,
      id: item.server_id || item.id,
    }));

    if (items.some((item) => String(item.id).startsWith("barang-"))) {
      showToast("Ada barang yang belum tersinkron. Coba lagi setelah sync selesai.", "error");
      return;
    }
    const payload = {
      id_user: getUser()?.id || null,
      nama_pembeli: namaPembeli || null,
      id_pembeli: selectedPembeliId,
      barang: items,
      total: totalKeseluruhan,
      utang,
      jumlah_bayar: utang ? Number(jumlahBayar || 0) : totalKeseluruhan,
      client_request_id: makeLocalId("sale"),
    };
    try {
      savingRef.current = true;
      const res = await addPenjualan(payload);
      if (res.status === "success") {
        showToast("Berhasil menyimpan penjualan!", "success");
        resetKeranjang();
        resetBarangAktif();
        resetSearch();
        resetPembeli();
        setUtang(false);
        setJumlahBayar("");
        emit("refresh-utang");
        emit("refresh-dashboard");
        return;
      }
      showToast("Gagal menyimpan penjualan!", "error");
    } catch (err) {
      console.error(err);
      showToast("Terjadi kesalahan saat menyimpan!", "error");
    } finally {
      savingRef.current = false;
    }
  };
  return {
    simpanPenjualan,
  };
}
