import { useState } from "preact/hooks";

import TambahPenjualan from "./pages/TambahPenjualan";
import Penjualan from "./pages/Penjualan";
import Utang from "./pages/Utang";
import Barang from "./pages/barang/index";

import TabItem from "./components/ui/TabItem";

export function App() {
  const [tab, setTab] = useState("tambahPenjualan");

  // 🔥 render content lebih clean
  const renderContent = () => {
    switch (tab) {
      case "tambahPenjualan":
        return <TambahPenjualan />;
      case "penjualan":
        return <Penjualan />;
      case "utang":
        return <Utang />;
      case "barang":
        return <Barang />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 p-4 overflow-y-auto">{renderContent()}</div>

      <div className="grid grid-cols-4 border-t bg-white">
        <TabItem
          icon="➕"
          label="Tambah"
          active={tab === "tambahPenjualan"}
          onClick={() => setTab("tambahPenjualan")}
        />
        <TabItem
          icon="📊"
          label="Penjualan"
          active={tab === "penjualan"}
          onClick={() => setTab("penjualan")}
        />
        <TabItem
          icon="💳"
          label="Utang"
          active={tab === "utang"}
          onClick={() => setTab("utang")}
        />
        <TabItem
          icon="📦"
          label="Barang"
          active={tab === "barang"}
          onClick={() => setTab("barang")}
        />
      </div>
    </div>
  );
}
