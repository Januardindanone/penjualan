export default function DistribusiChart({ sorted, loading }) {
  const max = sorted[0]?.total_terjual || 1;

  return (
    <div class="bg-white rounded-xl p-4 shadow-sm">
      <p class="text-sm font-semibold mb-3">Distribusi Penjualan</p>

      {loading ? (
        <p class="text-gray-400 text-sm">Memuat...</p>
      ) : (
        sorted.slice(0, 5).map((item) => {
          const percent = (item.total_terjual / max) * 100;

          return (
            <div class="mb-3">
              <div class="flex justify-between text-xs mb-1">
                <span>{item.nama_barang}</span>
                <span>{item.total_terjual}</span>
              </div>
              <div class="w-full h-2 bg-gray-100 rounded">
                <div
                  class="h-2 bg-gray-900 rounded"
                  style={{ width: percent + "%" }}
                />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
