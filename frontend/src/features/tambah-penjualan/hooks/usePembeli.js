import { useState, useEffect } from "preact/hooks";
import { getPembeli } from "../services/pembeliService";
export function usePembeli() {
  const [pembeliList, setPembeliList] = useState([]);
  const [namaPembeli, setNamaPembeli] = useState("");
  const [selectedPembeliId, setSelectedPembeliId] = useState(null);
  const [filteredPembeli, setFilteredPembeli] = useState([]);
  const [dropdownPembeliVisible, setDropdownPembeliVisible] = useState(false);
  useEffect(() => {
    getPembeli().then(setPembeliList);
  }, []);
  useEffect(() => {
    if (selectedPembeliId !== null) return;
    if (!namaPembeli.trim()) {
      setFilteredPembeli([]);
      return;
    }
    const hasil = pembeliList.filter((p) =>
      p.nama.toLowerCase().includes(namaPembeli.toLowerCase()),
    );
    setFilteredPembeli(hasil);
  }, [namaPembeli, pembeliList, selectedPembeliId]);
  const pilihPembeli = (item) => {
    setNamaPembeli(item.nama);
    setSelectedPembeliId(item.id);
    setDropdownPembeliVisible(false);
  };
  const resetPembeli = () => {
    setNamaPembeli("");
    setSelectedPembeliId(null);
    setDropdownPembeliVisible(false);
  };
  return {
    pembeliList,
    namaPembeli,
    setNamaPembeli,
    selectedPembeliId,
    setSelectedPembeliId,
    filteredPembeli,
    dropdownPembeliVisible,
    setDropdownPembeliVisible,
    pilihPembeli,
    resetPembeli,
  };
}
