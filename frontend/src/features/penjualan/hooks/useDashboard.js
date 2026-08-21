import { useEffect, useState } from "preact/hooks";
import { getDashboard } from "../services/penjualanService";
import { FILTER_MAP } from "../constants/dashboardFilter";
export default function useDashboard(activeFilter) {
  const [dashboard, setDashboard] = useState({
    penjualan: [],
    ringkasan: {},
    top: {},
    insight: {},
  });
  const [loading, setLoading] = useState(true);
  async function fetchDashboard() {
    setLoading(true);
    try {
      const backendFilter = FILTER_MAP[activeFilter] || "keseluruhan";
      const payload = await getDashboard(backendFilter);
      setDashboard({
        penjualan: payload.penjualan || [],
        ringkasan: payload.ringkasan || {},
        top: payload.top || {},
        insight: payload.insight || {},
      });
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchDashboard();
    window.addEventListener("refresh-dashboard", fetchDashboard);
    return () => {
      window.removeEventListener("refresh-dashboard", fetchDashboard);
    };
  }, [activeFilter]);
  return {
    ...dashboard,
    loading,
    refreshDashboard: fetchDashboard,
  };
}
