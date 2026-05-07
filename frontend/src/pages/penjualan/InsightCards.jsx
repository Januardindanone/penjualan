function Insight({ title, name, value }) {
  return (
    <div class="bg-white rounded-xl p-4 shadow-sm">
      <p class="text-xs text-gray-400">{title}</p>
      <p class="text-sm font-medium">{name || "-"}</p>
      <p class="text-xs text-gray-500">{value ? `Terjual ${value}` : "-"}</p>
    </div>
  );
}

export default function InsightCards({ top, least }) {
  return (
    <div class="grid grid-cols-2 gap-3">
      <Insight
        title="🔥 Terlaris"
        name={top?.nama_barang}
        value={top?.total_terjual}
      />

      <Insight
        title="⚠️ Kurang Laku"
        name={least?.nama_barang}
        value={least?.total_terjual}
      />
    </div>
  );
}
