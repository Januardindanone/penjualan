export default function UtangBayarModal({
  item,
  jumlahBayar,
  setJumlahBayar,
  onSubmit,
  onClose,
  formatRupiah,
}) {
  if (!item) return null;

  const total = item.total || 0;
  const sudah = item.sudah || 0;
  const sisa = total - sudah;

  return (
    <div class="p-4 space-y-5">
      {/* 🔥 HEADER */}
      <div class="text-center">
        <h3 class="text-lg font-semibold text-gray-800">Pembayaran</h3>
        <p class="text-xs text-gray-400 mt-1">{item.nama_pembeli}</p>
      </div>

      {/* 🔥 CARD UTAMA */}
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <p class="text-xs text-gray-400 mb-1">Sisa Utang</p>
        <p class="text-2xl font-bold text-red-500">{formatRupiah(sisa)}</p>

        <div class="flex justify-between text-xs text-gray-400 mt-3">
          <span>Total: {formatRupiah(total)}</span>
          <span>Dibayar: {formatRupiah(sudah)}</span>
        </div>
      </div>

      {/* 🔥 INPUT */}
      <div class="space-y-2">
        <label class="text-xs text-gray-400">Jumlah Bayar</label>

        <input
          type="number"
          placeholder="0"
          class="w-full text-lg font-semibold border-b pb-2 focus:outline-none focus:border-gray-800"
          value={jumlahBayar}
          min={0}
          max={sisa}
          onInput={(e) => setJumlahBayar(Number(e.target.value) || 0)}
        />

        {/* 🔥 QUICK ACTION */}
        <button
          class="text-xs text-blue-600 mt-1"
          onClick={() => setJumlahBayar(sisa)}
        >
          Bayar Lunas
        </button>
      </div>

      {/* 🔥 ACTION BUTTON */}
      <div class="space-y-2 pt-4">
        <button
          class="w-full py-3 rounded-xl bg-gray-900 text-white font-medium active:scale-[0.98]"
          onClick={onSubmit}
        >
          Simpan Pembayaran
        </button>

        <button class="w-full py-2 text-sm text-gray-400" onClick={onClose}>
          Batal
        </button>
      </div>
    </div>
  );
}
