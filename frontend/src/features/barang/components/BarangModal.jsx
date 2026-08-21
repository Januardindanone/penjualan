import BarangForm from "./BarangForm";
import HargaSpesialModal from "./HargaSpesialModal";

export default function BarangModal({
  modal,
  setModal,
  tambah,
  update,
  showToast,
}) {
  if (!modal) return null;

  return (
    <div class="fixed inset-0 z-50 flex items-center justify-center px-3">
      {/* BACKDROP + SOFT GRADIENT */}
      <div
        class="absolute inset-0 bg-gradient-to-br from-slate-100/80 via-blue-50/80 to-indigo-100/80 backdrop-blur-sm"
        onClick={() => setModal(null)}
      />

      {/* MODAL CARD */}
      <div class="relative w-full max-w-md rounded-2xl shadow-xl bg-white overflow-hidden">
        {/* HEADER */}
        <div class="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h2 class="text-sm font-semibold text-gray-800">
            {modal === "add" && "Tambah Barang"}
            {modal?.type === "edit" && "Edit Barang"}
            {modal?.type === "harga" && "Harga Spesial"}
          </h2>

          <button
            onClick={() => setModal(null)}
            class="text-gray-400 text-lg active:scale-90 transition"
          >
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div class="px-4 py-3 max-h-[75vh] overflow-auto">
          {modal === "add" && (
            <BarangForm
              onSubmit={async (data) => {
                const res = await tambah(data);

                if (res.success) {
                  showToast("Berhasil tambah barang", "success");
                  setModal(null);
                } else {
                  showToast(res.error || "Gagal tambah barang", "error");
                }
              }}
              onClose={() => setModal(null)}
            />
          )}

          {modal?.type === "edit" && (
            <BarangForm
              initial={modal.item}
              onSubmit={async (data) => {
                const success = await update(modal.item.id, data);

                if (success) {
                  showToast("Berhasil update", "success");
                  setModal(null);
                } else {
                  showToast("Gagal update barang", "error");
                }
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
        </div>
      </div>
    </div>
  );
}
