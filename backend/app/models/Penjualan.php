<?php

class Penjualan
{
    public static function createFull($data)
    {
        $db = Flight::get('db');

        try {
            // 🔥 START TRANSACTION
            $db->pdo->beginTransaction();

            // 🔥 1. HANDLE PEMBELI
            $idPembeli = $data['id_pembeli'] ?? null;

            if (!$idPembeli && !empty($data['nama_pembeli'])) {
                $db->insert('pembeli', [
                    'nama' => $data['nama_pembeli'],
                ]);

                $idPembeli = $db->id();
            }

            // 🔥 VALIDASI UTANG
            if (!empty($data['utang']) && !$idPembeli) {
                throw new Exception("Utang wajib ada pembeli");
            }

            if (!empty($data['utang']) && $data['jumlah_bayar'] > $data['total']) {
                throw new Exception("Jumlah bayar tidak boleh lebih besar dari total");
            }

            // 🔥 2. INSERT PENJUALAN
            $db->insert('penjualan', [
                'id_user' => $data['id_user'],
                'id_pembeli' => $idPembeli,
                'total_harga' => $data['total'],
                'is_lunas' => $data['utang'] ? 0 : 1,
            ]);

            $idPenjualan = $db->id();

            // 🔥 3. INSERT DETAIL
            foreach ($data['barang'] as $item) {
                $db->insert('detail_penjualan', [
                    'id_penjualan' => $idPenjualan,
                    'id_barang' => $item['id'],
                    'jumlah' => $item['jumlah'],
                    'harga_satuan' => $item['harga'],
                    'subtotal' => $item['total'],
                ]);


            }

            // 🔥 4. PEMBAYARAN UTANG
            if (!empty($data['utang']) && $data['jumlah_bayar'] > 0) {
                $db->insert('pembayaran_utang', [
                    'id_penjualan' => $idPenjualan,
                    'id_user' => $data['id_user'],
                    'jumlah_bayar' => $data['jumlah_bayar'],
                ]);
            }

            // 🔥 COMMIT
            $db->pdo->commit();

            return $idPenjualan;

        } catch (Exception $e) {
            // 🔥 ROLLBACK (INI YANG KAMU MAU)
            $db->pdo->rollBack();
            throw $e;
        }
    }
}
