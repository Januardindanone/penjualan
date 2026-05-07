export default function BarangAktif({
  barangAktif,
  setBarangAktif,
  jumlah,
  setJumlah,
  hargaSatuan,
  hitungTotal,
  tambahBarang,
}) {
  if (!barangAktif) return null;

  const total = hitungTotal();

  const updateJumlah = (val) => {
    const n = Math.max(1, Math.floor(val || 1));
    setJumlah(n);
  };

  return (
    <div class="space-y-3">
      {/* 🔥 CARD BARANG */}
      <div class="bg-white rounded-xl px-4 py-3 shadow-sm">
        <div class="flex items-center justify-between">
          {/* LEFT */}
          <div class="flex flex-col flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-800 truncate">
              {barangAktif.nama}
            </p>

            <p class="text-xs text-gray-400">
              {jumlah} × Rp {hargaSatuan.toLocaleString()}
            </p>
          </div>

          <div class="flex items-center gap-3">
            {/* RIGHT TOTAL */}
            <span class="text-sm font-semibold text-gray-900">
              Rp {total.toLocaleString()}
            </span>
            <button
              class="text-xs w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 active:scale-90"
              onClick={() => setBarangAktif(null)}
            >
              ❌
            </button>
          </div>
        </div>
      </div>

      {/* 🔥 QUANTITY CONTROL */}
      <div class="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center justify-between">
        {/* LABEL */}
        <span class="text-sm text-gray-500">Jumlah</span>

        {/* CONTROL */}
        <div class="flex items-center gap-3">
          <button
            class="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-lg"
            onClick={() => updateJumlah(jumlah - 1)}
          >
            −
          </button>

          <input
            type="number"
            class="w-12 text-center text-base font-semibold focus:outline-none"
            value={jumlah}
            onInput={(e) => updateJumlah(Number(e.target.value))}
          />

          <button
            class="w-9 h-9 flex items-center justify-center rounded-full bg-gray-900 text-white text-lg"
            onClick={() => updateJumlah(jumlah + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* 🔥 CTA */}
      <button
        class="w-full py-3 rounded-xl bg-green-600 text-white font-medium active:scale-[0.98]"
        onClick={tambahBarang}
      >
        Tambah barang lain
      </button>
    </div>
  );
}
