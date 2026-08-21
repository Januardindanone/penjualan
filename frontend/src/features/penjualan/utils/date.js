export function getMonthLabel(offset) {
  const date = new Date();

  date.setMonth(date.getMonth() - offset);

  return date.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
}
