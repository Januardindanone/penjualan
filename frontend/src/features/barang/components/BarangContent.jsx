import { useState } from "preact/hooks";
import Loading from "@/shared/components/ui/Loading";

export default function BarangContent({
  data,
  loading,
  isSearching,
  hasMore,
  loaderRef,
  onEdit,
  onDelete,
  onHarga,
}) {
  const [confirm, setConfirm] = useState(null);

  if (loading && data.length === 0) {
    return <Loading text="Memuat data barang..." />;
  }

  return (
    <div class="py-2">
      {data.map((item) => (
        <div
          key={item.id}
          class="py-2 bg-white px-2 mb-1 rounded-lg border-b border-blue-200 last:border-b-0"
        >
          {/* ROW 1 */}
          <div class="flex justify-between items-center">
            <div class="font-medium text-sm text-gray-800 truncate">
              {item.nama}
            </div>

            <div class="text-sm font-semibold text-gray-700">
              Rp {item.harga}
            </div>
          </div>

          {/* ROW 2 */}
          <div class="flex justify-between items-center mt-1">
            <div class="text-xs text-gray-500">
              <button class="text-emerald-500" onClick={() => onHarga(item)}>
                Harga Spesial
              </button>
            </div>

            <div class="flex items-center gap-2 text-xs">
              <button class="text-blue-500" onClick={() => onEdit(item)}>
                Edit
              </button>

              <button class="text-red-500" onClick={() => setConfirm(item)}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* MODAL KONFIRMASI */}
      {confirm && (
        <div class="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* BACKDROP */}
          <div
            class="absolute inset-0 bg-black/30"
            onClick={() => setConfirm(null)}
          />

          {/* CARD */}
          <div class="relative w-full max-w-sm bg-white rounded-xl shadow-lg p-4 border border-gray-100">
            <h3 class="text-sm font-semibold text-gray-800 mb-2">
              Hapus Barang?
            </h3>

            <p class="text-xs text-gray-500 mb-4">
              "{confirm.nama}" akan dihapus. Tindakan ini tidak bisa dibatalkan.
            </p>

            <div class="flex justify-end gap-2">
              <button
                onClick={() => setConfirm(null)}
                class="px-3 py-2 text-sm text-gray-500 bg-grey-100 text-grey-400 border border-grey-200 active:scale-95 transition"
              >
                Batal
              </button>

              <button
                onClick={() => {
                  onDelete(confirm);
                  setConfirm(null);
                }}
                class="px-4 py-2 text-sm rounded-lg 
                       bg-red-50 text-red-600 border border-red-200 
                       active:scale-95 transition"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EMPTY SEARCH */}
      {isSearching && data.length === 0 && (
        <p class="text-center text-gray-400 mt-3">Tidak ditemukan</p>
      )}

      {/* INFINITE SCROLL */}
      {!isSearching && <div ref={loaderRef} class="h-8" />}

      {/* LOADING MORE */}
      {!isSearching && loading && <Loading text="Memuat..." />}
    </div>
  );
}
