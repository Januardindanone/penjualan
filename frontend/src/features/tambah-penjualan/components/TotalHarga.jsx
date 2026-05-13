export default function TotalHarga({
  totalKeseluruhan,
  dataBarang,
  barangAktif,
  utang,
  setUtang,
  jumlahBayar,
  setJumlahBayar,
  namaPembeli,
}) {
  if (!dataBarang.length && !barangAktif) return null;

  return (
    <div class="space-y-3">
      {/* 🔥 TOTAL CARD */}
      <div class="bg-white rounded-xl px-4 py-4 mt-2 shadow-sm">
        <p class="text-xs text-gray-400 ">Total</p>

        <p class="text-2xl font-bold text-gray-900">
          Rp {totalKeseluruhan.toLocaleString()}
        </p>
      </div>

      {/* 🔥 UTANG TOGGLE */}
      {namaPembeli.trim().length >= 3 && (
        <div class="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center justify-between">
          <span class="text-sm text-gray-700">Transaksi Utang</span>

          {/* SWITCH STYLE */}
          <button
            class={`w-12 h-6 flex items-center rounded-full p-1 transition ${
              utang ? "bg-blue-600" : "bg-gray-300"
            }`}
            onClick={() => setUtang(!utang)}
          >
            <div
              class={`w-4 h-4 bg-white rounded-full shadow transform transition ${
                utang ? "translate-x-6" : ""
              }`}
            />
          </button>
        </div>
      )}

      {/* 🔥 INPUT BAYAR */}
      {utang && (
        <div class="bg-white rounded-xl px-4 py-3 shadow-sm space-y-2">
          <label class="text-xs text-gray-400">Jumlah Bayar</label>

          <input
            type="number"
            placeholder="0"
            class="w-full text-lg font-semibold border-b pb-2 focus:outline-none focus:border-gray-800"
            value={jumlahBayar}
            onInput={(e) => setJumlahBayar(Number(e.target.value) || 0)}
          />
        </div>
      )}
    </div>
  );
}
