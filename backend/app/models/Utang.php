<?php

class Utang
{
    public static function all()
    {
        $db = Flight::get('db');

        // 🔥 ambil semua penjualan utang
        $data = $db->query("
            SELECT 
                p.id AS id_penjualan,
                pb.nama AS nama_pembeli,
                u.nama AS nama_penjual,
                p.total_harga AS total_utang,
                COALESCE(SUM(pu.jumlah_bayar), 0) AS total_bayar,
                (p.total_harga - COALESCE(SUM(pu.jumlah_bayar), 0)) AS sisa_utang,
                p.created_at AS tanggal_transaksi
            FROM penjualan p
            LEFT JOIN pembeli pb ON pb.id = p.id_pembeli
            LEFT JOIN user u ON u.id = p.id_user
            LEFT JOIN pembayaran_utang pu ON pu.id_penjualan = p.id
            WHERE p.is_lunas = 0
            GROUP BY p.id
            ORDER BY p.id DESC
        ")->fetchAll();

        // 🔥 ambil detail barang per transaksi
        foreach ($data as &$item) {
            $detail = $db->select('detail_penjualan', [
                '[>]barang' => ['id_barang' => 'id'],
            ], [
                'barang.nama(nama_barang)',
                'detail_penjualan.jumlah',
                'detail_penjualan.harga_satuan',
                'detail_penjualan.subtotal',
            ], [
                'id_penjualan' => $item['id_penjualan'],
            ]);

            $item['detailBarang'] = $detail;
        }

        return $data;
    }

    // 🔥 simpan pembayaran utang
    public static function bayar($id_penjualan, $id_user, $jumlah)
    {
        $db = Flight::get('db');

        try {
            $db->pdo->beginTransaction();

            // 🔥 insert pembayaran
            $totalBayarSebelumnya = $db->sum('pembayaran_utang', 'jumlah_bayar', [
                'id_penjualan' => $id_penjualan,
            ]);

            $totalUtang = $db->get('penjualan', 'total_harga', [
                'id' => $id_penjualan,
                'is_lunas' => 0,
            ]);

            if (!$totalUtang) {
                throw new Exception('Utang tidak ditemukan atau sudah lunas');
            }

            if (($totalBayarSebelumnya + $jumlah) > $totalUtang) {
                throw new Exception('Jumlah bayar melebihi sisa utang');
            }

            $db->insert('pembayaran_utang', [
                'id_penjualan' => $id_penjualan,
                'id_user' => $id_user,
                'jumlah_bayar' => $jumlah,
            ]);

            // 🔥 hitung total bayar
            $totalBayar = $db->sum('pembayaran_utang', 'jumlah_bayar', [
                'id_penjualan' => $id_penjualan,
            ]);

            // 🔥 kalau lunas → update
            if ($totalBayar >= $totalUtang) {
                $db->update('penjualan', [
                    'is_lunas' => 1,
                ], [
                    'id' => $id_penjualan,
                ]);
            }

            $db->pdo->commit();

            return true;

        } catch (Exception $e) {
            $db->pdo->rollBack();
            throw $e;
        }
    }
}
