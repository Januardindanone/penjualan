import { INSIGHT_TYPE_CONFIG } from "../constants/insightConfig";
function getBarColor(index) {
  if (index === 0) {
    return "bg-blue-900/10";
  }
  if (index === 1) {
    return "bg-blue-600/10";
  }
  return "bg-blue-400/10";
}
function getRankColor(index) {
  if (index === 0) {
    return "bg-blue-900 text-white";
  }
  if (index === 1) {
    return "bg-blue-600 text-white";
  }
  return "bg-white border border-blue-200 text-gray-700";
}
function EmptyState() {
  return (
    <div
      class="
        rounded-2xl
        bg-gray-50
        py-5
        text-center
        text-xs
        text-gray-400
      "
    >
      Belum ada data
    </div>
  );
}
function InsightItem({ item, index, max, config }) {
  const value = config?.getValue?.(item) || 0;

  const label = config?.getLabel?.(item) || "-";

  const name = config?.getName?.(item) || "-";

  const width = max ? (value / max) * 100 : 0;
  return (
    <div
      class="
        relative
        overflow-hidden
        rounded-2xl
        border border-gray-100
        bg-gray-50/80
      "
    >
      {/* BAR */}
      <div
        class={`
          absolute
          left-0 top-0 bottom-0
          rounded-2xl
          ${getBarColor(index)}
        `}
        style={{
          width: `${width}%`,
        }}
      />
      {/* CONTENT */}
      <div
        class="
          relative
          flex items-center
          gap-2
          px-2.5 py-2.5
        "
      >
        {/* RANK */}
        <div
          class={`
            w-7 h-7
            rounded-xl
            flex items-center justify-center
            text-[10px]
            font-bold
            flex-shrink-0
            ${getRankColor(index)}
          `}
        >
          {index + 1}
        </div>
        {/* TEXT */}
        <div class="min-w-0">
          <div class="text-[13px] font-medium text-gray-900 truncate">
            {name}
          </div>
          <div class="text-[10px] text-gray-500">{label}</div>
        </div>
      </div>
    </div>
  );
}
function Insight({ title, subtitle, items = [], type, icon }) {
  const config = INSIGHT_TYPE_CONFIG[type];
  const max = items.length > 0 ? config.getValue(items[0]) : 1;
  return (
    <div
      class="
        relative
        overflow-hidden
        rounded-[26px]
        border border-gray-100
        bg-white
        shadow-sm
      "
    >
      {/* BG EFFECT */}
      <div
        class="
          absolute
          -top-8
          -right-8
          w-24 h-24
          rounded-full
          bg-gray-100/70
          blur-2xl
        "
      />
      {/* HEADER */}
      <div class="relative px-4 pt-4 pb-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-3 min-w-0">
            <div
              class="
                w-9 h-9
                rounded-2xl
                bg-gray-900
                text-white
                flex items-center justify-center
                text-sm
                shadow-sm
                flex-shrink-0
              "
            >
              {icon}
            </div>
            <div class="min-w-0">
              <h3 class="text-sm font-semibold text-gray-900 truncate">
                {title}
              </h3>
              <p class="text-[10px] text-gray-500 truncate">{subtitle}</p>
            </div>
          </div>
          <div
            class="
              px-2 py-1
              rounded-full
              bg-gray-100
              text-[9px]
              font-semibold
              text-gray-500
              flex-shrink-0
            "
          >
            TOP 3
          </div>
        </div>
      </div>
      {/* CONTENT */}
      <div class="relative px-2.5 pb-2.5">
        {!items.length ? (
          <EmptyState />
        ) : (
          <div class="space-y-1.5">
            {items.map((item, index) => (
              <InsightItem
                key={index}
                item={item}
                index={index}
                max={max}
                config={config}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default function InsightCards({ top }) {
  return (
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
      <Insight
        icon="🔥"
        title="Barang Terlaris"
        subtitle="Produk paling diminati"
        items={top?.barang_terlaris}
        type="barang"
      />
      <Insight
        icon="👑"
        title="Pelanggan Setia"
        subtitle="Pembeli paling aktif"
        items={top?.pembeli_setia}
        type="pelanggan"
      />
      <Insight
        icon="💎"
        title="Pelanggan Sultan"
        subtitle="Total belanja terbesar"
        items={top?.pelanggan_sultan}
        type="sultan"
      />
    </div>
  );
}
