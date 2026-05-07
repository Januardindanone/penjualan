export default function UtangTable({
  data,
  onDetail,
  onBayar,
  formatRupiah,
  safeNumber,
}) {
  if (!data?.length) {
    return (
      <p class="text-center text-gray-400 text-sm py-6">Tidak ada data utang</p>
    );
  }

  return (
    <div class="space-y-3">
      {data.map((row) => {
        const total = safeNumber(row.total);
        const sudah = safeNumber(row.sudah);
        const sisa = total - sudah;

        return (
          <div class="bg-white rounded-xl px-4 py-3 shadow-sm">
            {/* 🔹 HEADER */}
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm font-semibold text-gray-800">
                {row.nama_pembeli || "-"}
              </span>

              <span class="text-sm font-bold text-red-500">
                {formatRupiah(sisa)}
              </span>
            </div>

            {/* 🔹 DETAIL */}
            <div class="flex justify-between text-xs text-gray-500 mb-2">
              <span>Total: {formatRupiah(total)}</span>
              <span>Bayar: {formatRupiah(sudah)}</span>
            </div>

            {/* 🔹 PROGRESS */}
            <div class="w-full h-1.5 bg-gray-100 rounded mb-3">
              <div
                class="h-1.5 bg-blue-500 rounded"
                style={{
                  width: `${Math.min((sudah / total) * 100 || 0, 100)}%`,
                }}
              />
            </div>

            {/* 🔹 ACTION */}
            <div class="flex gap-2">
              <button
                onClick={() => onDetail(row)}
                class="flex-1 py-1.5 text-xs rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
              >
                Detail
              </button>

              <button
                onClick={() => onBayar(row)}
                class="flex-1 py-1.5 text-xs rounded-lg bg-blue-500 text-white hover:bg-blue-600"
              >
                Bayar
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
