import { useState, useEffect } from "preact/hooks";

import { getBarang } from "@/features/barang/services/barangService";

export function useBarangSearch(dataBarang) {
  const [keyword, setKeyword] = useState("");

  const [dropdown, setDropdown] = useState([]);

  const [dropdownLoading, setDropdownLoading] = useState(false);

  useEffect(() => {
    const text = keyword.trim();

    if (!text) {
      setDropdown([]);
      return;
    }

    if (text.length < 2) {
      return;
    }

    const timeout = setTimeout(async () => {
      setDropdownLoading(true);

      try {
        const hasil = await getBarang(null, 10, text);

        const filtered = hasil.filter(
          (b) => !dataBarang.some((d) => d.id === b.id),
        );

        setDropdown(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setDropdownLoading(false);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword, dataBarang]);

  const resetSearch = () => {
    setKeyword("");

    setDropdown([]);
  };

  return {
    keyword,
    setKeyword,

    dropdown,
    dropdownLoading,

    resetSearch,
  };
}
