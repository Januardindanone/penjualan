import { useState, useEffect, useRef } from "preact/hooks";

import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Toast from "../../components/ui/Toast";
import ConfirmAction from "../../components/form/ConfirmAction";

import BarangTable from "./BarangTable";
import BarangForm from "./BarangForm";
import HargaSpesialModal from "./HargaSpesialModal";

import { useBarang } from "./useBarang";

export default function Barang() {
  const { dataBarang, fetchMore, loading, hasMore, tambah, update, hapus } =
    useBarang();

  const loaderRef = useRef(null);

  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  // 🔍 filter (sementara frontend)
  const filteredData = dataBarang.filter((item) =>
    item.nama.toLowerCase().includes(searchText.toLowerCase()),
  );

  // 🔥 FIX: pakai Intersection Observer (BUKAN scroll event)
  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && hasMore && !loading) {
          fetchMore();
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0,
      },
    );

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [hasMore, loading]);

  return (
    <div>
      <h2 className="text-2xl text-center font-bold text-blue-700 mb-4">
        📦 Data Barang
      </h2>

      {/* 🔥 ACTION BAR */}
      <div className="flex gap-2 mb-4">
        <Button onClick={() => setModal("add")}>➕ Tambah Barang</Button>

        <input
          type="text"
          placeholder="Cari barang..."
          value={searchText}
          onInput={(e) => setSearchText(e.target.value)}
          className="flex-1 border px-4 py-2 rounded shadow focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 🔥 TABLE */}
      <BarangTable
        data={filteredData}
        onEdit={(item) => setModal({ type: "edit", item })}
        onDelete={(item) => setConfirmDelete(item)}
        onHarga={(item) => setModal({ type: "harga", item })}
      />

      {/* 🔥 SENTINEL (trigger load) */}
      <div ref={loaderRef} className="h-10" />

      {/* 🔥 LOADING */}
      {loading && <p className="text-center text-gray-400 mt-2">Loading...</p>}

      {!hasMore && (
        <p className="text-center text-gray-300 text-sm mt-2">
          Semua data sudah dimuat
        </p>
      )}

      {/* 🔥 MODAL */}
      <Modal open={!!modal} onClose={() => setModal(null)}>
        {modal === "add" && (
          <BarangForm
            onSubmit={async (data) => {
              await tambah(data);
              showToast("Berhasil menambah barang", "success");
              setModal(null);
            }}
            onClose={() => setModal(null)}
          />
        )}

        {modal?.type === "edit" && (
          <BarangForm
            initial={modal.item}
            onSubmit={async (data) => {
              await update(modal.item.id, data);
              showToast("Berhasil mengubah barang", "success");
              setModal(null);
            }}
            onClose={() => setModal(null)}
          />
        )}

        {modal?.type === "harga" && (
          <HargaSpesialModal
            barang={modal.item}
            onClose={() => setModal(null)}
          />
        )}
      </Modal>

      {/* 🔥 CONFIRM DELETE */}
      {confirmDelete && (
        <ConfirmAction
          name={confirmDelete.nama}
          actionText="Hapus"
          onConfirm={async () => {
            await hapus(confirmDelete.id);
            showToast(`Berhasil menghapus ${confirmDelete.nama}`, "success");
            setConfirmDelete(null);
          }}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      {/* 🔥 TOAST */}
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
