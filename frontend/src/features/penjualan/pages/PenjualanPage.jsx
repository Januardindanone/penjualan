import { useState, useMemo } from "preact/hooks";

import Title from "@/shared/components/ui/Title";
import Loading from "@/shared/components/ui/Loading";

import useDashboard from "../hooks/useDashboard";

import FilterBar from "../components/FilterBar";
import SummaryCards from "../components/SummaryCards";
import InsightCards from "../components/InsightCards";
import DistribusiChart from "../components/DistribusiChart";
import { DASHBOARD_FILTERS } from "../constants/dashboardFilter";

export default function Penjualan() {
  const [activeFilter, setActiveFilter] = useState("Hari Ini");

  const { top, penjualan, ringkasan, insight, loading } =
    useDashboard(activeFilter);

  const sorted = useMemo(() => {
    return [...penjualan].sort((a, b) => b.total_terjual - a.total_terjual);
  }, [penjualan]);

  const totalItem = useMemo(() => {
    return penjualan.reduce(
      (total, item) => total + Number(item.total_terjual || 0),
      0,
    );
  }, [penjualan]);

  const avg = useMemo(() => {
    if (!ringkasan.total_transaksi) {
      return 0;
    }

    return Math.round(ringkasan.total_penjualan / ringkasan.total_transaksi);
  }, [ringkasan]);

  return (
    <div class="space-y-5">
      <Title>Dashboard Penjualan</Title>

      {loading ? (
        <Loading text="Memuat data penjualan..." />
      ) : (
        <>
          <div
            class="
              bg-white
              rounded-2xl
              p-4
              shadow-sm
              border border-gray-100
            "
          >
            <FilterBar
              filters={DASHBOARD_FILTERS}
              active={activeFilter}
              onChange={setActiveFilter}
            />
          </div>

          <SummaryCards ringkasan={ringkasan} avg={avg} totalItem={totalItem} />

          <InsightCards top={top} />

          <DistribusiChart sorted={sorted} />
        </>
      )}
    </div>
  );
}
