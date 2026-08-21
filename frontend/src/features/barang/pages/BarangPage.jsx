import { useEffect, useState } from "preact/hooks";

import Title from "@/shared/components/ui/Title";
import Toast from "@/shared/components/ui/Toast";

import useDebounce from "@/shared/hooks/useDebounce";

import { useBarang } from "../hooks/useBarang";

import BarangToolbar from "../components/BarangToolbar";
import BarangContent from "../components/BarangContent";
import BarangModal from "../components/BarangModal";

export default function BarangPage() {
  const { dataBarang, searchBarang, loading, tambah, update, hapus } =
    useBarang();

  const [modal, setModal] = useState(null);

  const [toast, setToast] = useState(null);

  const [searchText, setSearchText] = useState("");

  const debouncedSearch = useDebounce(searchText, 300);

  // SEARCH
  useEffect(() => {
    const keyword = debouncedSearch.trim();

    searchBarang(keyword);
  }, [debouncedSearch]);

  // TOAST
  const showToast = (message, type = "success") => {
    setToast({
      message,
      type,
    });
  };

  return (
    <div>
      <Title>Data Barang</Title>

      <BarangToolbar
        searchText={searchText}
        setSearchText={setSearchText}
        onAdd={() => setModal("add")}
      />

      <BarangContent
        data={dataBarang}
        loading={loading}
        onEdit={(item) =>
          setModal({
            type: "edit",
            item,
          })
        }
        onDelete={(item) => hapus(item.id)}
        onHarga={(item) =>
          setModal({
            type: "harga",
            item,
          })
        }
      />

      <BarangModal
        modal={modal}
        setModal={setModal}
        tambah={tambah}
        update={update}
        showToast={showToast}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
