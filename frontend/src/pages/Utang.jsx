import { h } from "preact";
import { useState, useEffect } from "preact/hooks";

import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import Table from "../components/ui/Table";
import Toast from "../components/ui/Toast";

import { getUtang, addPembayaranUtang } from "../services/utangService";

import { getUser } from "../services/authService";

export default function Utang() {
  const [dataUtang, setDataUtang] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Modal state
  const [modalType, setModalType] = useState(null); // 'detail' or 'bayar'
  const [modalItem, setModalItem] = useState(null);
  const [jumlahBayar, setJumlahBayar] = useState(0);

  // Format Rupiah
  const formatRupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;

  // Safety number conversion, fallback 0
  const safeNumber = (val) => {
    const numberVal = Number(val);
    if (isNaN(numberVal)) return 0;
    return numberVal;
  };

  const [idUser, setIdUser] = useState(null);

  useEffect(() => {
    const fetchIdUser = async () => {
      try {
        const res = await getIdUser();
        setIdUser(res);
      } catch (err) {
        setIdUser(null);
        console.error("Gagal mengambil id user:", err);
      }
    };
    fetchIdUser();
  }, []);

  useEffect(() => {
    async function fetchData() {
      try {
        const apiData = await getUtang();
        // Map data jadi sesuai struktur aplikasi
        const mappedData = apiData.map((item) => ({
          id: item.id_penjualan,
          nama_pembeli: item.nama_pembeli,
          nama_penjual: item.nama_penjual,
          total: safeNumber(item.total_utang),
          sudah: safeNumber(item.total_bayar),
          sisa: safeNumber(item.sisa_utang),
          tglBeli: item.tanggal_transaksi,
          detailBarang: item.detailBarang.map((b) => ({
            nama: b.nama_barang,
            jumlah: b.jumlah,
            harga: safeNumber(b.harga_satuan),
            subtotal: safeNumber(b.subtotal),
            tanggal: b.tanggal_penjualan,
          })),
          tglLunas:
            safeNumber(item.sisa_utang) <= 0 ? item.tanggal_transaksi : null,
        }));
        setDataUtang(mappedData);
      } catch (error) {
        setToast({
          message: error.message || "Gagal memuat data utang",
          type: "error",
        });
      }
    }
    fetchData();
  }, []);

  // Open detail modal
  const bukaModalDetail = (item) => {
    if (!item) return;
    setModalType("detail");
    setModalItem(item);
    setModalOpen(true);
  };

  // Open bayar modal
  const bukaModalBayar = (item) => {
    if (!item) return;
    setModalType("bayar");
    setModalItem(item);
    setJumlahBayar(0);
    setModalOpen(true);
  };

  // Handle pembayaran submit
  const handleBayarSubmit = async () => {
    if (!modalItem) return;
    const sisa = modalItem.total - modalItem.sudah;
    if (jumlahBayar <= 0 || jumlahBayar > sisa) {
      showToast("Jumlah bayar tidak valid", "error");
      return;
    }

    try {
      // Panggil API untuk simpan pembayaran
      await addPembayaranUtang({
        id_penjualan: modalItem.id,
        jumlah_bayar: jumlahBayar,
        id_user: idUser,
      });

      // Update state lokal setelah sukses
      const newList = dataUtang.map((d) => {
        if (d.id === modalItem.id) {
          let sudahBaru = d.sudah + jumlahBayar;
          if (sudahBaru > d.total) sudahBaru = d.total;
          let tglLunas =
            sudahBaru >= d.total
              ? new Date().toLocaleDateString("id-ID", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : d.tglLunas;
          return { ...d, sudah: sudahBaru, tglLunas };
        }
        return d;
      });
      setDataUtang(newList);

      showToast(`Berhasil bayar ${formatRupiah(jumlahBayar)}`, "success");
      setModalOpen(false);
    } catch (error) {
      showToast(error.message || "Gagal menyimpan pembayaran", "error");
    }
  };

  // Show Toast helper
  const showToast = (msg, type = "info") => setToast({ message: msg, type });

  // Render modal content for detail or bayar
  const renderModalContent = () => {
    if (!modalItem) return null;

    const total = modalItem.total || 0;
    const sudah = modalItem.sudah || 0;
    const sisa = total - sudah;

    if (modalType === "detail") {
      return (
        <div class="p-4">
          <h3 class="text-blue-700 font-bold mb-4 text-center text-xl border-b pb-2">
            🧾 Detail Utang
          </h3>
          <div class="text-sm space-y-2 mb-4 bg-blue-50 p-3 rounded-lg border border-blue-100">
            <p class="flex justify-between">
              <strong>Nama Pembeli:</strong>{" "}
              <span class="font-semibold text-gray-800">
                {modalItem.nama_pembeli}
              </span>
            </p>
            <p class="flex justify-between">
              <span>Tgl. Transaksi:</span>{" "}
              <span class="text-gray-600">{modalItem.tglBeli || "-"}</span>
            </p>
            <p class="flex justify-between">
              <span>Penjual:</span> <span>{modalItem.nama_penjual}</span>
            </p>
            <p class="flex justify-between">
              <span>Total Utang:</span>{" "}
              <span class="font-bold text-red-600">{formatRupiah(total)}</span>
            </p>
            <p class="flex justify-between">
              <span>Sudah Dibayar:</span>{" "}
              <span class="font-semibold text-green-700">
                {formatRupiah(sudah)}
              </span>
            </p>
            <p class="flex justify-between border-t border-dashed pt-2 mt-1">
              <span>Sisa Utang:</span>{" "}
              <span class="font-extrabold text-red-600">
                {formatRupiah(sisa)}
              </span>
            </p>
          </div>
          <div class="border-t pt-4">
            <p class="text-base font-semibold text-blue-600 mb-2">
              Item Belanja:
            </p>
            <ul class="text-sm list-disc space-y-1 text-gray-700">
              {modalItem.detailBarang && modalItem.detailBarang.length > 0 ? (
                modalItem.detailBarang.map((b, idx) => (
                  <li key={idx} class="flex justify-between pr-4">
                    <span>{`${b.nama} (${b.jumlah})`}</span>
                    {/*<span class="font-medium">{formatRupiah(b.subtotal)}</span>*/}
                  </li>
                ))
              ) : (
                <li class="list-none ml-[-20px] text-center text-gray-500">
                  Tidak ada detail barang.
                </li>
              )}
            </ul>
          </div>
          <div class="mt-6 text-center">
            <Button color="gray" onClick={() => setModalOpen(false)}>
              Tutup
            </Button>
          </div>
        </div>
      );
    } else if (modalType === "bayar") {
      return (
        <div class="p-4">
          <h3 class="text-green-700 font-bold mb-4 text-center text-xl border-b pb-2">
            💰 Pembayaran Utang
          </h3>
          <div class="bg-green-50 border border-green-100 rounded-lg p-3 space-y-1 text-sm mb-4">
            <p class="flex justify-between">
              <span>Nama:</span>{" "}
              <span class="font-semibold text-blue-700">
                {modalItem.nama_pembeli}
              </span>
            </p>
            <p class="flex justify-between">
              <span>Total Utang:</span>{" "}
              <span class="font-semibold">{formatRupiah(total)}</span>
            </p>
            <p class="flex justify-between">
              <span>Sudah Dibayar:</span>{" "}
              <span class="font-semibold text-green-700">
                {formatRupiah(sudah)}
              </span>
            </p>
            <p class="flex justify-between border-t border-dashed pt-2 mt-1">
              <span>Sisa Utang:</span>{" "}
              <span class="font-bold text-red-600">{formatRupiah(sisa)}</span>
            </p>
          </div>
          <div class="grid grid-cols-2 gap-2 mt-2 items-center">
            <div class="flex flex-col">
              <label class="text-xs">Jumlah Bayar</label>
              <input
                type="number"
                placeholder="Jumlah Bayar"
                class="w-full border rounded-lg p-2.5 text-sm"
                value={jumlahBayar}
                min={0}
                max={sisa}
                onInput={(e) =>
                  setJumlahBayar(parseInt(e.target.value, 10) || 0)
                }
              />
            </div>
            <div class="flex justify-end mt-3">
              <Button onClick={() => setJumlahBayar(sisa)} color="green">
                Bayar Lunas
              </Button>
            </div>
          </div>

          <div class="flex justify-between mt-8">
            <Button color="gray" onClick={() => setModalOpen(false)}>
              Tutup
            </Button>
            <button
              class="border border-blue-800 bg-blue-400 rounded-lg flex-grow ml-4"
              onClick={handleBayarSubmit}
            >
              Simpan Pembayaran
            </button>
          </div>
        </div>
      );
    }
    return null;
  };

  // Table kolom dan aksi
  const columns = [
    { key: "nama_pembeli", label: "Nama" },
    {
      key: "sisa",
      label: "Sisa Utang",
      render: (row) =>
        formatRupiah(safeNumber(row.total) - safeNumber(row.sudah)),
    },
  ];

  const actions = [
    {
      label: "Detail",
      onClick: bukaModalDetail,
      color:
        "border-blue-500 text-blue-600 hover:bg-blue-50 active:bg-blue-400",
    },
    {
      label: "Bayar",
      onClick: bukaModalBayar,
      hidden: (row) => safeNumber(row.total) === safeNumber(row.sudah),
      color:
        "border-green-500 text-green-600 hover:bg-green-50 active:bg-green-400",
    },
  ];

  return (
    <div class="min-h-screen">
      <header class="text-center mb-8">
        <h1 class="text-2xl font-bold text-blue-700 tracking-wide">
          💳 Data Utang
        </h1>
      </header>
      <section class="mb-8">
        <h2 class="text-lg font-semibold text-red-600 flex items-center gap-2 mb-4">
          🔴 Belum Lunas
          <span class="text-xs font-normal text-gray-400">
            ({dataUtang.length} data)
          </span>
        </h2>
        <Table
          columns={columns}
          data={dataUtang}
          actions={actions}
          emptyMessage="Tidak ada data utang."
        />
      </section>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        {renderModalContent()}
      </Modal>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
