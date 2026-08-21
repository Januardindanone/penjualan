import { getMonthLabel } from "../utils/date";

const bulanLalu = getMonthLabel(1);
const duaBulanLalu = getMonthLabel(2);

export const DASHBOARD_FILTERS = ["Hari Ini", "Kemarin", "Bulan Ini", "Semua"];

export const FILTER_MAP = {
  "Hari Ini": "hari-ini",
  Kemarin: "kemarin",
  "Bulan Ini": "30-hari",

  [bulanLalu]: "1-bulan-lalu",
  [duaBulanLalu]: "2-bulan-lalu",

  Semua: "keseluruhan",
};
