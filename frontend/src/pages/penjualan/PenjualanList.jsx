export default function PenjualanList({ data, loading }) {
  if (loading) return <p class="text-gray-400 text-sm">Memuat...</p>;
  if (!data.length) return <p class="text-gray-400 text-sm">Tidak ada data</p>;

  return (
    <div class="space-y-2">
      {data.map((item, i) => (
        <div class="bg-white rounded-xl p-3 shadow-sm flex justify-between">
          <div>
            <p class="text-sm">{item.nama_barang}</p>
            <p class="text-xs text-gray-400">#{i + 1}</p>
          </div>
          <p class="font-semibold">{item.total_terjual}</p>
        </div>
      ))}
    </div>
  );
}
