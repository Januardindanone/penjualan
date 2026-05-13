import { formatTanggal } from "@/shared/utils/dateHelper";

export default function UtangDetailModal({ item, onClose, formatRupiah }) {
  if (!item) return null;

  const total = item.total || 0;
  const sudah = item.sudah || 0;
  const sisa = total - sudah;

  return (
    <div class="p-4 space-y-5">
      {/* 🔥 HEADER */}
      <div class="text-center">
        <h3 class="text-lg font-semibold text-gray-800">Detail Utang</h3>
        <p class="text-xs text-gray-400 mt-1">{formatTanggal(item.tglBeli)}</p>
      </div>

      {/* 🔥 CARD UTAMA (FOCUS) */}
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <p class="text-xs text-gray-400 mb-1">Sisa Utang</p>
        <p class="text-2xl font-bold text-red-500">{formatRupiah(sisa)}</p>

        <div class="flex justify-between text-xs text-gray-400 mt-3">
          <span>Total: {formatRupiah(total)}</span>
          <span>Dibayar: {formatRupiah(sudah)}</span>
        </div>
      </div>

      {/* 🔥 INFO RINGAN */}
      <div class="space-y-2 text-sm">
        <div class="flex justify-between">
          <span class="text-gray-400">Pembeli</span>
          <span class="font-medium text-gray-800">{item.nama_pembeli}</span>
        </div>

        <div class="flex justify-between">
          <span class="text-gray-400">Penjual</span>
          <span class="text-gray-700">{item.nama_penjual || "-"}</span>
        </div>
      </div>

      {/* 🔥 LIST BARANG (MINIMAL) */}
      <div>
        <p class="text-xs text-gray-400 mb-2">Item</p>

        <div class="divide-y">
          {item.detailBarang && item.detailBarang.length > 0 ? (
            item.detailBarang.map((b, idx) => (
              <div key={idx} class="flex justify-between py-2 text-sm">
                <span class="text-gray-700">
                  {b.nama_barang} ×{b.jumlah}
                </span>
                <span class="font-medium">{formatRupiah(b.subtotal)}</span>
              </div>
            ))
          ) : (
            <p class="text-center text-xs text-gray-400">Tidak ada item</p>
          )}
        </div>
      </div>

      {/* 🔥 BUTTON */}
      <button
        class="w-full py-2.5 rounded-xl bg-gray-900 text-white text-sm font-medium active:scale-[0.98]"
        onClick={onClose}
      >
        Tutup
      </button>
    </div>
  );
}
