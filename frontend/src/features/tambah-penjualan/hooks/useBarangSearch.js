import { useEffect, useState } from "preact/hooks";

export function useBarangSearch(semuaBarang = [], dataBarang = []) {
  const [keyword, setKeyword] = useState("");

  const [dropdown, setDropdown] = useState([]);

  useEffect(() => {
    const text = keyword.trim().toLowerCase().replace(/\s/g, "");

    // RESET
    if (!text) {
      setDropdown([]);

      return;
    }

    // FILTER LOCAL
    const filtered = semuaBarang.filter((item) => {
      // SUDAH DIPILIH
      const sudahAda = dataBarang.some((d) => d.id === item.id);

      if (sudahAda) {
        return false;
      }

      const nama = item.nama.toLowerCase().replace(/\s/g, "");

      return nama.includes(text);
    });

    // BATASI 10
    setDropdown(filtered.slice(0, 10));
  }, [keyword, semuaBarang, dataBarang]);

  const resetSearch = () => {
    setKeyword("");

    setDropdown([]);
  };

  return {
    keyword,
    setKeyword,

    dropdown,

    resetSearch,
  };
}
