export default function BarangToolbar({ searchText, setSearchText, onAdd }) {
  return (
    <div class="py-2 mb-2">
      <div class="flex items-center gap-2">
        {/* 🔍 SEARCH */}
        <div
          class="flex items-center flex-1 bg-white rounded-xl px-3 py-2 
                        border border-gray-200
                        focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-200 
                        transition"
        >
          <span class="text-gray-400 text-sm mr-2">🔍</span>

          <input
            type="text"
            placeholder="Cari barang..."
            value={searchText}
            onInput={(e) => setSearchText(e.target.value)}
            class="bg-transparent outline-none text-sm flex-1"
          />

          {searchText && (
            <button
              class="text-gray-400 text-sm active:scale-90 transition"
              onClick={() => setSearchText("")}
            >
              ✕
            </button>
          )}
        </div>

        {/* ➕ ADD BUTTON */}
        <button
          onClick={onAdd}
          class="w-10 h-10 font-bold text-xl flex items-center justify-center rounded-2xl 
                 bg-white text-blue-600 
                 border border-blue-200
                 hover:bg-blue-50
                 active:scale-90 transition"
        >
          +
        </button>
      </div>
    </div>
  );
}
