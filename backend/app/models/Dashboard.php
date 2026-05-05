<?php

class Dashboard
{
    private static function getWhere($filter)
    {
        switch ($filter) {
            case 'hari-ini':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-d 00:00:00'),
                    "penjualan.created_at[<=]" => date('Y-m-d 23:59:59'),
                ];

            case '7-hari':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-d 00:00:00', strtotime('-6 days')),
                    "penjualan.created_at[<=]" => date('Y-m-d 23:59:59'),
                ];

            case '30-hari':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-d 00:00:00', strtotime('-29 days')),
                    "penjualan.created_at[<=]" => date('Y-m-d 23:59:59'),
                ];

            default:
                return []; // keseluruhan
        }
    }

    public static function getDashboard($filter = 'keseluruhan')
    {
        $db = Flight::get('db');

        try {

            $where = self::getWhere($filter);

            // 🔥 1. RINGKASAN
            $totalTransaksi = $db->count('penjualan', $where);
            $totalPenjualan = $db->sum('penjualan', 'total_harga', $where);

            // 🔥 2. AMBIL DATA DETAIL + JOIN PENJUALAN (PENTING)
            $rows = $db->select('detail_penjualan', [
                '[>]barang' => ['id_barang' => 'id'],
                '[>]penjualan' => ['id_penjualan' => 'id'],
            ], [
                'detail_penjualan.id_barang',
                'barang.nama',
                'detail_penjualan.jumlah',
            ], $where);

            // 🔥 3. GROUP DI PHP
            $clean = [];

            foreach ($rows as $row) {
                $id = $row['id_barang'];
                $nama = $row['nama'];
                $jumlah = (int) $row['jumlah'];

                if (!isset($clean[$id])) {
                    $clean[$id] = [
                        'nama_barang' => $nama,
                        'total_terjual' => 0,
                    ];
                }

                $clean[$id]['total_terjual'] += $jumlah;
            }

            $penjualan = array_values($clean);

            // 🔥 4. SORT
            usort($penjualan, fn($a, $b) => $b['total_terjual'] <=> $a['total_terjual']);

            // 🔥 5. DERIVED
            $totalItem = array_sum(array_column($penjualan, 'total_terjual'));

            $avg = $totalTransaksi
                ? (int) ($totalPenjualan / $totalTransaksi)
                : 0;

            $top = $penjualan[0] ?? null;
            $least = !empty($penjualan)
                ? $penjualan[count($penjualan) - 1]
                : null;

            // 🔥 6. RETURN
            return [
                'ringkasan' => [
                    'total_transaksi' => (int) $totalTransaksi,
                    'total_penjualan' => (int) ($totalPenjualan ?: 0),
                    'rata_rata' => $avg,
                    'total_item' => (int) $totalItem,
                ],
                'penjualan' => $penjualan,
                'insight' => [
                    'terlaris' => $top,
                    'kurang_laku' => $least,
                ],
            ];

        } catch (Exception $e) {
            throw $e;
        }
    }
}
