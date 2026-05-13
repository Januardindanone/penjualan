export default function PembeliInput({
  namaPembeli,
  setNamaPembeli,
  pembeliList,
  selectedPembeliId,
  setSelectedPembeliId,
  filteredPembeli,
  dropdownPembeliVisible,
  setDropdownPembeliVisible,
  pilihPembeli,
}) {
  return (
    <div class="relative">
      {/* 🔥 INPUT */}
      <div class="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center">
        <span class="text-gray-400 mr-2">👤</span>

        <input
          type="text"
          placeholder="Nama pembeli..."
          class="flex-1 text-sm focus:outline-none"
          value={namaPembeli}
          onInput={(e) => {
            const val = e.target.value;
            setNamaPembeli(val);

            // reset selected jika manual edit
            if (
              selectedPembeliId !== null &&
              val !== pembeliList.find((p) => p.id === selectedPembeliId)?.nama
            ) {
              setSelectedPembeliId(null);
            }

            setDropdownPembeliVisible(val.trim() !== "");
          }}
          onFocus={() => {
            if (namaPembeli.trim()) setDropdownPembeliVisible(true);
          }}
          onBlur={() => {
            setTimeout(() => setDropdownPembeliVisible(false), 120);
          }}
        />

        {/* CLEAR BUTTON */}
        {namaPembeli && (
          <button
            class="text-gray-400 text-sm"
            onClick={() => {
              setNamaPembeli("");
              setSelectedPembeliId(null);
              setDropdownPembeliVisible(false);
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* 🔥 DROPDOWN */}
      {dropdownPembeliVisible && filteredPembeli.length > 0 && (
        <div class="absolute z-20 w-full mt-2">
          <div class="bg-white rounded-xl shadow-lg max-h-56 overflow-y-auto divide-y">
            {filteredPembeli.map((item) => (
              <div
                key={item.id}
                class="px-4 py-3 text-sm text-gray-800 active:bg-gray-100 cursor-pointer flex items-center justify-between"
                onMouseDown={(e) => {
                  e.preventDefault();
                  pilihPembeli(item);
                }}
              >
                <span>{item.nama}</span>

                {/* tanda terpilih */}
                {item.id === selectedPembeliId && (
                  <span class="text-blue-600 text-xs">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
