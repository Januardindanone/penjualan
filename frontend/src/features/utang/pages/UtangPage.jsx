import Modal from "@/shared/components/ui/Modal";
import Toast from "@/shared/components/ui/Toast";
import Title from "@/shared/components/ui/Title";
import Loading from "@/shared/components/ui/Loading";
import { useUtang } from "../hooks/useUtang";

import UtangTable from "../components/UtangTable";
import UtangDetailModal from "../components/UtangDetailModal";
import UtangBayarModal from "../components/UtangBayarModal";

export default function Utang() {
  const state = useUtang();

  return (
    <div>
      <Title>Data Utang</Title>

      {/* 🔥 CONTENT */}
      {state.loading ? (
        <Loading text="Memuat data utang..." />
      ) : state.dataUtang.length === 0 ? (
        <p class="text-center text-gray-400 text-sm py-6">
          Tidak ada data utang
        </p>
      ) : (
        <UtangTable
          data={state.dataUtang}
          onDetail={state.bukaModalDetail}
          onBayar={state.bukaModalBayar}
          formatRupiah={state.formatRupiah}
          safeNumber={state.safeNumber}
        />
      )}

      {/* 🔥 MODAL */}
      <Modal open={state.modalOpen}>
        {state.modalType === "detail" && (
          <UtangDetailModal
            item={state.modalItem}
            onClose={() => state.setModalOpen(false)}
            formatRupiah={state.formatRupiah}
          />
        )}

        {state.modalType === "bayar" && (
          <UtangBayarModal
            item={state.modalItem}
            jumlahBayar={state.jumlahBayar}
            setJumlahBayar={state.setJumlahBayar}
            onSubmit={state.handleBayarSubmit}
            onClose={() => state.setModalOpen(false)}
            formatRupiah={state.formatRupiah}
          />
        )}
      </Modal>

      {/* 🔥 TOAST */}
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
