export default function BarangInput({
  keyword,
  setKeyword,
  dropdown,
  pilihBarang,
  inputRef,
}) {
  return (
    <div class="relative">
      {/* 🔥 INPUT */}
      <div class="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center">
        <span class="text-gray-400 mr-2">🔍</span>

        <input
          ref={inputRef}
          type="text"
          placeholder="Cari barang..."
          class="flex-1 text-sm focus:outline-none"
          value={keyword}
          onInput={(e) => setKeyword(e.target.value)}
        />

        {keyword && (
          <button class="text-gray-400 text-sm" onClick={() => setKeyword("")}>
            ✕
          </button>
        )}
      </div>

      {/* 🔥 DROPDOWN */}
      {dropdown.length > 0 && (
        <div class="absolute z-20 w-full mt-2">
          <div class="bg-white rounded-xl shadow-lg max-h-56 overflow-y-auto divide-y">
            {dropdown.map((item) => (
              <div
                key={item.id}
                class="px-4 py-3 flex items-center justify-between text-sm active:bg-gray-100 cursor-pointer"
                onClick={() => pilihBarang(item)}
              >
                {/* LEFT */}
                <div class="flex flex-col">
                  <span class="text-gray-800 font-medium">{item.nama}</span>
                  <span class="text-xs text-gray-400">
                    Rp {item.harga.toLocaleString()}
                  </span>
                </div>

                {/* RIGHT */}
                <span class="text-gray-300 text-xs">›</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
