import { useState } from "preact/hooks";

export default function BarangForm({ initial = {}, onSubmit, onClose }) {
  const [form, setForm] = useState({
    nama: initial.nama || "",
    harga: initial.harga || "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      class="flex flex-col gap-3"
    >
      {/* NAMA */}
      <div>
        <label class="text-xs text-gray-500 mb-1 block">Nama Barang</label>
        <input
          type="text"
          value={form.nama}
          onInput={(e) => handleChange("nama", e.target.value)}
          placeholder="Masukkan nama barang"
          class="w-full px-3 py-2 rounded-lg 
                 bg-white/60 backdrop-blur
                 border border-blue-100
                 focus:bg-white/80 focus:border-blue-400 focus:ring-1 focus:ring-blue-200
                 outline-none text-sm text-gray-800 placeholder-gray-400"
        />
      </div>

      {/* HARGA */}
      <div>
        <label class="text-xs text-gray-500 mb-1 block">Harga</label>
        <input
          type="number"
          value={form.harga}
          onInput={(e) => handleChange("harga", e.target.value)}
          placeholder="Masukkan harga"
          class="w-full px-3 py-2 rounded-lg 
                 bg-white/60 backdrop-blur
                 border border-blue-100
                 focus:bg-white/80 focus:border-blue-400 focus:ring-1 focus:ring-blue-200
                 outline-none text-sm text-gray-800 placeholder-gray-400"
        />
      </div>

      {/* ACTION */}
      <div class="flex justify-end gap-2 mt-2">
        <button
          type="button"
          onClick={onClose}
          class="px-4 py-2 rounded-2xl text-sm 
                 bg-gray-100 text-gray-600 border border-gray-200
                 active:scale-95 transition"
        >
          Batal
        </button>

        <button
          type="submit"
          class="px-4 py-2 rounded-2xl text-sm 
                 bg-blue-100 text-blue-600 border border-blue-200
                 active:scale-95 transition"
        >
          Simpan
        </button>
      </div>
    </form>
  );
}
