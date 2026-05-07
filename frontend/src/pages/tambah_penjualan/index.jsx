import Toast from "../../components/ui/Toast";
import Title from "../../components/ui/Title";

import { useTambahPenjualan } from "./useTambahPenjualan";

import PembeliInput from "./PembeliInput";
import BarangInput from "./BarangInput";
import BarangAktif from "./BarangAktif";
import BarangList from "./BarangList";
import TotalHarga from "./TotalHarga";

export default function TambahPenjualan() {
  const state = useTambahPenjualan();

  return (
    <div>
      <Title>Tambah Penjualan</Title>

      {/* 🔥 WRAPPER UTAMA */}
      <div class="mt-2 space-y-2">
        <PembeliInput {...state} />

        <BarangList {...state} />

        {!state.barangAktif && <BarangInput {...state} />}

        <BarangAktif {...state} />

        <TotalHarga {...state} />

        <button
          class="w-full py-3 rounded-xl bg-gray-900 text-white font-medium text-sm active:scale-[0.98]"
          onClick={state.simpanPenjualan}
        >
          Simpan Penjualan
        </button>
      </div>

      {state.toast && (
        <Toast
          message={state.toast.message}
          type={state.toast.type}
          onClose={() => state.setToast(null)}
        />
      )}
    </div>
  );
}
