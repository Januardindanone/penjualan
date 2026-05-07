import { useState, useRef, useEffect } from "preact/hooks";

import Title from "../../components/ui/Title";
import Toast from "../../components/ui/Toast";

import { useBarang } from "./useBarang";

import BarangToolbar from "./BarangToolbar";
import BarangContent from "./BarangContent";
import BarangModal from "./BarangModal";

export default function Barang() {
  const {
    dataBarang,
    fetchMore,
    searchBarang,
    loading,
    hasMore,
    tambah,
    update,
    hapus,
  } = useBarang();

  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchText, setSearchText] = useState("");

  const loaderRef = useRef(null);

  const isSearching = searchText.trim().length >= 3;

  // 🔥 debounce search 2 detik
  useEffect(() => {
    const keyword = searchText.trim();

    // kosong → kembali pagination normal
    if (keyword === "") {
      searchBarang("");
      return;
    }

    // minimal 3 karakter
    if (keyword.length < 3) {
      return;
    }

    const timeout = setTimeout(() => {
      searchBarang(keyword);
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchText]);

  // 🔥 infinite scroll hanya saat tidak search
  useEffect(() => {
    if (!loaderRef.current || isSearching) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore && !loading) {
        fetchMore();
      }
    });

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [hasMore, loading, isSearching]);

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
        isSearching={isSearching}
        hasMore={hasMore}
        loaderRef={loaderRef}
        onEdit={(item) => setModal({ type: "edit", item })}
        onDelete={(item) => hapus(item.id)}
        onHarga={(item) => setModal({ type: "harga", item })}
      />

      <BarangModal
        modal={modal}
        setModal={setModal}
        tambah={tambah}
        update={update}
        showToast={(msg, type) =>
          setToast({
            message: msg,
            type,
          })
        }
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
