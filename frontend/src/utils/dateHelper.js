// src/utils/dateHelper.js

export const formatTanggal = (dateStr) => {
  if (!dateStr) return "-";

  const date = new Date(dateStr);

  return date.toLocaleString("id-ID", {
    weekday: "long", // Senin
    day: "numeric", // 12
    month: "long", // April
    year: "numeric", // 2026
    hour: "2-digit", // 13
    minute: "2-digit", // 30
    hour12: false, // 24 jam
  });
};
