function num(n) {
  return Number(n ?? 0).toLocaleString();
}

function Card({ title, value, highlight }) {
  return (
    <div
      class={`p-4 rounded-xl shadow-sm ${highlight ? "bg-green-50" : "bg-white"}`}
    >
      <p class="text-xs text-gray-400">{title}</p>
      <p class={`text-lg font-bold ${highlight ? "text-green-600" : ""}`}>
        {value}
      </p>
    </div>
  );
}

export default function SummaryCards({ ringkasan, avg, totalItem }) {
  return (
    <div class="grid grid-cols-2 gap-3">
      <Card
        title="Penjualan"
        value={`Rp ${num(ringkasan.total_penjualan)}`}
        highlight
      />
      <Card title="Transaksi" value={num(ringkasan.total_transaksi)} />
      <Card title="Rata-rata" value={`Rp ${num(avg)}`} />
      <Card title="Item Terjual" value={num(totalItem)} />
    </div>
  );
}
