import { formatRupiah } from "../utils/format";

export const INSIGHT_TYPE_CONFIG = {
  barang: {
    getValue: (item) => item.total_terjual,
    getLabel: (item) => `${item.total_terjual} item`,
    getName: (item) => item.nama_barang,
  },

  pelanggan: {
    getValue: (item) => item.jumlah_transaksi,
    getLabel: (item) => `${item.jumlah_transaksi} x transaksi`,
    getName: (item) => item.nama_pelanggan,
  },

  sultan: {
    getValue: (item) => item.total_belanja,
    getLabel: (item) => formatRupiah(item.total_belanja),
    getName: (item) => item.nama_pelanggan,
  },
};
