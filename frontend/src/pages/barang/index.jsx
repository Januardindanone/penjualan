import { useState } from "preact/hooks";

import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Toast from "../../components/ui/Toast";

import BarangTable from "./BarangTable";
import BarangForm from "./BarangForm";
import HargaSpesialModal from "./HargaSpesialModal";

import { useBarang } from "./useBarang";

export default function Barang() {
  const { dataBarang, tambah, update, hapus } = useBarang();

  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchText, setSearchText] = useState("");

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  // 🔍 Filter data (fitur search)
  const filteredData = dataBarang.filter((item) =>
    item.nama.toLowerCase().includes(searchText.toLowerCase()),
  );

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
        onDelete={async (item) => {
          await hapus(item.id);
          showToast(`Berhasil menghapus ${item.nama}`, "success");
        }}
        onHarga={(item) => setModal({ type: "harga", item })}
      />

      {/* 🔥 MODAL */}
      <Modal open={!!modal} onClose={() => setModal(null)}>
        {/* Tambah */}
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

        {/* Edit */}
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

        {/* Harga Spesial */}
        {modal?.type === "harga" && (
          <HargaSpesialModal
            barang={modal.item}
            onClose={() => setModal(null)}
          />
        )}
      </Modal>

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
