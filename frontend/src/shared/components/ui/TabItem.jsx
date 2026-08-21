export default function TabItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      class={`
        relative flex items-center justify-center gap-2
        flex-1 py-2 px-3 text-sm
        transition-all duration-200
        ${
          active
            ? "text-blue-600 font-semibold"
            : "text-gray-500 hover:text-gray-700"
        }
      `}
    >
      <span
        class={`
          text-base transition-transform
          ${active ? "scale-110" : ""}
        `}
      >
        {icon}
      </span>

      <span>{label}</span>

      {/* 🔥 UNDERLINE */}
      <span
        class={`
          absolute bottom-0 left-1/2 -translate-x-1/2
          h-[2.5px] w-full rounded-full bg-blue-500
          transition-all duration-200
          ${active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-50"}
        `}
      />
    </button>
  );
}
