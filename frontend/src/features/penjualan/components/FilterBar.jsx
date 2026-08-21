export default function FilterBar({ filters, active, onChange }) {
  return (
    <div
      class="
        flex gap-2
        overflow-x-auto
        pb-1
        scrollbar-hide
      "
    >
      {filters.map((f) => {
        const isActive = active === f;

        return (
          <button
            key={f}
            onClick={() => onChange(f)}
            class={`
              flex-shrink-0
              px-4 py-2.5
              rounded-xl
              text-sm font-medium
              transition-all duration-200
              border
              whitespace-nowrap
              active:scale-95

              ${
                isActive
                  ? `
                    bg-gray-900
                    text-white
                    border-gray-900
                    shadow-md
                  `
                  : `
                    bg-white
                    text-gray-700
                    border-gray-200
                    hover:border-gray-300
                    hover:bg-gray-50
                  `
              }
            `}
          >
            {f}
          </button>
        );
      })}
    </div>
  );
}
