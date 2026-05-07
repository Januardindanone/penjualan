import { h } from "preact";
import { useState, useMemo } from "preact/hooks";
import Title from "../../components/ui/Title";
import Loading from "../../components/ui/Loading";
import useDashboard from "./usePenjualan";
import FilterBar from "./FilterBar";
import SummaryCards from "./SummaryCards";
import InsightCards from "./InsightCards";
import DistribusiChart from "./DistribusiChart";
import PenjualanList from "./PenjualanList";

const filters = ["Hari Ini", "7 Hari", "30 Hari", "Semua"];

export default function Penjualan() {
  const [activeFilter, setActiveFilter] = useState("Hari Ini");

  const { data, ringkasan, insight, loading } = useDashboard(activeFilter);

  const sorted = [...data].sort((a, b) => b.total_terjual - a.total_terjual);

  const totalItem = useMemo(
    () => data.reduce((a, b) => a + Number(b.total_terjual || 0), 0),
    [data],
  );

  const avg = useMemo(() => {
    if (!ringkasan.total_transaksi) return 0;
    return Math.round(ringkasan.total_penjualan / ringkasan.total_transaksi);
  }, [ringkasan]);

  const top = insight?.terlaris || sorted[0];
  const least = insight?.kurang_laku || sorted[sorted.length - 1];
  return (
    <div>
      <Title>Dashboard Penjualan</Title>

      {loading ? (
        <Loading text="Memuat data penjualan..." />
      ) : (
        <div class="space-y-5">
          <FilterBar
            filters={filters}
            active={activeFilter}
            onChange={setActiveFilter}
          />

          <SummaryCards ringkasan={ringkasan} avg={avg} totalItem={totalItem} />

          <InsightCards top={top} least={least} />

          <DistribusiChart sorted={sorted} />

          <PenjualanList data={sorted} />
        </div>
      )}
    </div>
  );
}
