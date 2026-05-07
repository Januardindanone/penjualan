export default function BarangList({ dataBarang, hapusBarang }) {
  if (!dataBarang.length) return null;

  return (
    <div class="space-y-2">
      {dataBarang.map((item) => (
        <div
          key={item.id}
          class="bg-white rounded-xl px-4 py-3 flex items-center justify-between shadow-sm"
        >
          {/* 🔥 LEFT: NAMA + HARGA */}
          <div class="flex flex-col flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-800 truncate">
              {item.nama}
            </p>

            <p class="text-xs text-gray-400">
              {item.jumlah} × Rp {item.harga.toLocaleString()}
            </p>
          </div>

          {/* 🔥 RIGHT: TOTAL + DELETE */}
          <div class="flex items-center gap-3">
            {/* TOTAL */}
            <span class="text-sm font-semibold text-gray-900">
              Rp {item.total.toLocaleString()}
            </span>

            {/* DELETE */}
            <button
              class="text-xs w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 active:scale-90"
              onClick={() => hapusBarang(item.id)}
            >
              ❌
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
