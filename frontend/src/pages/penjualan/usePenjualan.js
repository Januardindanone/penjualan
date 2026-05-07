import { useState, useEffect } from "preact/hooks";
import { getDashboard } from "../../services/penjualanService";

export default function useDashboard(activeFilter) {
  const [data, setData] = useState([]);
  const [ringkasan, setRingkasan] = useState({});
  const [insight, setInsight] = useState({});
  const [loading, setLoading] = useState(true);

  const filterMap = {
    "Hari Ini": "hari-ini",
    "7 Hari": "7-hari",
    "30 Hari": "30-hari",
    Semua: "keseluruhan",
  };

  // 🔥 FETCH DATA
  const fetchDashboard = async () => {
    setLoading(true);

    try {
      const backendFilter = filterMap[activeFilter] || "keseluruhan";

      const res = await getDashboard(backendFilter);

      const payload = res?.data?.data || res;

      setRingkasan(payload.ringkasan || {});
      setData(payload.penjualan || []);
      setInsight(payload.insight || {});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();

    // 🔥 LISTENER REFRESH
    const handleRefresh = () => {
      fetchDashboard();
    };

    window.addEventListener("refresh-dashboard", handleRefresh);

    return () => {
      window.removeEventListener("refresh-dashboard", handleRefresh);
    };
  }, [activeFilter]);

  return {
    data,
    ringkasan,
    insight,
    loading,
    fetchDashboard,
  };
}
