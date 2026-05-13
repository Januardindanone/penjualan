export default function hitungTotal({
  barangAktif,
  hargaSpesial,
  hargaSatuan,
  jumlah,
}) {
  if (!barangAktif) return 0;

  if (!hargaSpesial?.length) {
    return hargaSatuan * jumlah;
  }

  let sisa = jumlah;

  let total = 0;

  const paket = [...hargaSpesial].sort(
    (a, b) => b.jumlah_minimal - a.jumlah_minimal,
  );

  for (const p of paket) {
    while (sisa >= p.jumlah_minimal) {
      total += Number(p.harga_total);

      sisa -= Number(p.jumlah_minimal);
    }
  }

  return total + sisa * hargaSatuan;
}
