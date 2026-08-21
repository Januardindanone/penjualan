<?php

class Penjualan
{
    private static function hasColumn($table, $column)
    {
        $db = Flight::get('db');
        $stmt = $db->pdo->prepare("SHOW COLUMNS FROM `$table` LIKE ?");
        $stmt->execute([$column]);

        return (bool) $stmt->fetch();
    }

    public static function createFull($data)
    {
        $db = Flight::get('db');

        try {
            // 🔥 START TRANSACTION
            $db->pdo->beginTransaction();

            $hasClientRequestId = self::hasColumn('penjualan', 'client_request_id');
            $clientRequestId = trim((string) ($data['client_request_id'] ?? ''));

            if ($hasClientRequestId && $clientRequestId !== '') {
                $existingId = $db->get('penjualan', 'id', [
                    'client_request_id' => $clientRequestId,
                ]);

                if ($existingId) {
                    $db->pdo->commit();
                    return $existingId;
                }
            }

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
            $penjualanRow = [
                'id_user' => $data['id_user'],
                'id_pembeli' => $idPembeli,
                'total_harga' => $data['total'],
                'is_lunas' => $data['utang'] ? 0 : 1,
            ];

            if ($hasClientRequestId && $clientRequestId !== '') {
                $penjualanRow['client_request_id'] = $clientRequestId;
            }

            $db->insert('penjualan', $penjualanRow);

            $idPenjualan = $db->id();
            $hasStok = self::hasColumn('barang', 'stok');

            // 🔥 3. INSERT DETAIL
            foreach ($data['barang'] as $item) {
                if ($hasStok) {
                    $stmt = $db->pdo->prepare(
                        'UPDATE barang SET stok = stok - :jumlah WHERE id = :id AND deleted_at IS NULL AND stok >= :jumlah',
                    );
                    $stmt->execute([
                        ':jumlah' => (int) $item['jumlah'],
                        ':id' => (int) $item['id'],
                    ]);

                    if ($stmt->rowCount() !== 1) {
                        throw new Exception("Stok barang tidak cukup");
                    }
                } else {
                    $exists = $db->get('barang', 'id', [
                        'id' => (int) $item['id'],
                        'deleted_at' => null,
                    ]);

                    if (!$exists) {
                        throw new Exception("Barang tidak ditemukan");
                    }
                }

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
