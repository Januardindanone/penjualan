import { useEffect, useState } from "preact/hooks";
import { useAuth } from "@/features/auth/hooks/useAuth";

import Login from "@/features/auth/pages/LoginPage";

import TambahPenjualan from "@/features/tambah-penjualan/pages/TambahPenjualanPage";
import Penjualan from "@/features/penjualan/pages/PenjualanPage";
import Utang from "@/features/utang/pages/UtangPage";
import Barang from "@/features/barang/pages/BarangPage";

import TabItem from "@/shared/components/ui/TabItem";
import Loading from "@/shared/components/ui/Loading";
import { subscribeSyncStatus } from "@/shared/sync/syncStatus";

export function App() {
  const [tab, setTab] = useState("tambahPenjualan");
  const [syncStatus, setSyncStatus] = useState(null);

  const { user, isLogin, loading, logout } = useAuth();

  useEffect(() => subscribeSyncStatus(setSyncStatus), []);

  // 🔥 LOADING GLOBAL
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  // 🔐 LOGIN SCREEN
  if (!isLogin) {
    return <Login onLoginSuccess={() => window.location.reload()} />;
  }

  // 🔥 ICONS
  const icons = {
    tambah: (
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14" stroke-linecap="round" />
      </svg>
    ),
    penjualan: (
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M4 19V5M10 19V9M16 19v-6M22 19V3" stroke-linecap="round" />
      </svg>
    ),
    utang: (
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
    barang: (
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 7v10l9 4 9-4V7" />
      </svg>
    ),
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      {/* HEADER */}
      <div className="flex justify-between items-center px-4 py-2 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="text-sm font-medium text-gray-700">
          Halo, {user?.nama || "User"}
        </div>

        <div className="text-[11px] text-gray-500">
          {!syncStatus?.online
            ? "Offline"
            : syncStatus?.active
              ? "Sync..."
              : syncStatus?.error
                ? "Sync error"
                : "Synced"}
        </div>

        <button
          className="text-red-500 text-sm font-semibold active:scale-95 transition"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* CONTENT (KEEP ALIVE TABS) */}
      <div className="flex-1 p-3 overflow-y-auto">
        <div className={tab === "tambahPenjualan" ? "" : "hidden"}>
          <TambahPenjualan />
        </div>

        <div className={tab === "penjualan" ? "" : "hidden"}>
          <Penjualan />
        </div>

        <div className={tab === "utang" ? "" : "hidden"}>
          <Utang />
        </div>

        <div className={tab === "barang" ? "" : "hidden"}>
          <Barang />
        </div>
      </div>

      {/* TAB BAR */}
      <div className="grid grid-cols-4 border-t border-gray-100 bg-white/90 backdrop-blur">
        <TabItem
          label="Tambah"
          icon={icons.tambah}
          active={tab === "tambahPenjualan"}
          onClick={() => setTab("tambahPenjualan")}
        />

        <TabItem
          label="Penjualan"
          icon={icons.penjualan}
          active={tab === "penjualan"}
          onClick={() => setTab("penjualan")}
        />

        <TabItem
          label="Utang"
          icon={icons.utang}
          active={tab === "utang"}
          onClick={() => setTab("utang")}
        />

        <TabItem
          label="Barang"
          icon={icons.barang}
          active={tab === "barang"}
          onClick={() => setTab("barang")}
        />
      </div>
    </div>
  );
}
