export default function FilterBar({ filters, active, onChange }) {
  return (
    <div class="flex gap-2 overflow-x-auto">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          class={`px-4 py-2 rounded-full text-sm ${
            active === f
              ? "bg-gray-900 text-white"
              : "bg-white text-gray-600 shadow"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
