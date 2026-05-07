export default function Loading({ text = "Memuat data..." }) {
  return (
    <div class="flex flex-col items-center justify-center py-10">
      {/* 🔄 SPINNER */}
      <div class="relative w-8 h-8">
        <div class="absolute inset-0 rounded-full border-2 border-gray-200"></div>
        <div class="absolute inset-0 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"></div>
      </div>

      {/* TEXT */}
      <p class="mt-3 text-xs text-gray-400">{text}</p>
    </div>
  );
}
