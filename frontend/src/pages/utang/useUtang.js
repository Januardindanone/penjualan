import { useState, useEffect } from "preact/hooks";
import { getUtang, addPembayaranUtang } from "../../services/utangService";
import { getUser } from "../../services/authService";

export function useUtang() {
  const [dataUtang, setDataUtang] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [modalItem, setModalItem] = useState(null);
  const [jumlahBayar, setJumlahBayar] = useState(0);

  const [idUser, setIdUser] = useState(1);

  const safeNumber = (val) => {
    const n = Number(val);
    return isNaN(n) ? 0 : n;
  };

  const formatRupiah = (n) => `Rp ${safeNumber(n).toLocaleString("id-ID")}`;

  const showToast = (message, type = "info") => setToast({ message, type });

  // 🔥 FETCH DATA
  const fetchData = async () => {
    setLoading(true);

    try {
      const apiData = await getUtang();

      const mapped = (apiData || []).map((item) => ({
        id: item.id_penjualan,
        nama_pembeli: item.nama_pembeli,
        nama_penjual: item.nama_penjual,
        total: safeNumber(item.total_utang),
        sudah: safeNumber(item.total_bayar),
        sisa: safeNumber(item.sisa_utang),
        tglBeli: item.tanggal_transaksi,
        detailBarang: item.detailBarang || [],
      }));

      setDataUtang(mapped);
    } catch (err) {
      showToast(err.message, "error");
      setDataUtang([]);
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  };

  // 🔥 INITIAL LOAD + LISTENER
  useEffect(() => {
    fetchData();

    const handleRefresh = () => {
      fetchData();
    };

    window.addEventListener("refresh-utang", handleRefresh);

    return () => {
      window.removeEventListener("refresh-utang", handleRefresh);
    };
  }, []);

  // 🔥 MODAL ACTIONS
  const bukaModalDetail = (item) => {
    setModalType("detail");
    setModalItem(item);
    setModalOpen(true);
  };

  const bukaModalBayar = (item) => {
    setModalType("bayar");
    setModalItem(item);
    setJumlahBayar(0);
    setModalOpen(true);
  };

  // 🔥 SUBMIT BAYAR
  const handleBayarSubmit = async () => {
    const sisa = modalItem.total - modalItem.sudah;

    if (jumlahBayar <= 0 || jumlahBayar > sisa) {
      showToast("Jumlah bayar tidak valid", "error");
      return;
    }

    try {
      await addPembayaranUtang({
        id_penjualan: modalItem.id,
        jumlah_bayar: jumlahBayar,
        id_user: idUser,
      });

      // refresh data utang
      fetchData();

      showToast("Berhasil bayar", "success");
      setModalOpen(false);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return {
    dataUtang,
    loading,
    modalOpen,
    modalType,
    modalItem,
    jumlahBayar,
    setJumlahBayar,
    setModalOpen,
    bukaModalDetail,
    bukaModalBayar,
    handleBayarSubmit,
    toast,
    setToast,
    formatRupiah,
    safeNumber,
    fetchData,
  };
}
