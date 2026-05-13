import { useState, useRef, useEffect } from "preact/hooks";

import Title from "@/components/ui/Title";
import Toast from "@/components/ui/Toast";

import useDebounce from "@/shared/hooks/useDebounce";
import useInfiniteScroll from "@/shared/hooks/useInfiniteScroll";
import { useBarang } from "../hooks/useBarang";

import BarangToolbar from "../components/BarangToolbar";
import BarangContent from "../components/BarangContent";
import BarangModal from "../components/BarangModal";

export default function BarangPage() {
  const {
    dataBarang,
    fetchMore,
    searchBarang,
    loading,
    hasMore,
    isSearching,
    tambah,
    update,
    hapus,
  } = useBarang();

  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchText, setSearchText] = useState("");

  const loaderRef = useRef(null);

  const debouncedSearch = useDebounce(searchText, 500);

  const showToast = (message, type = "success") => {
    setToast({
      message,
      type,
    });
  };

  // search barang
  useEffect(() => {
    const keyword = debouncedSearch.trim();

    // reset ke mode pagination normal
    if (!keyword) {
      searchBarang("");
      return;
    }

    // minimal 3 karakter
    if (keyword.length < 3) {
      return;
    }

    searchBarang(keyword);
  }, [debouncedSearch]);

  useInfiniteScroll({
    targetRef: loaderRef,
    enabled: !isSearching,
    hasMore,
    loading,
    onLoadMore: fetchMore,
  });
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
