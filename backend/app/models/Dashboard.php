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

            case 'kemarin':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-d 00:00:00', strtotime('-1 day')),
                    "penjualan.created_at[<=]" => date('Y-m-d 23:59:59', strtotime('-1 day')),
                ];

            case '30-hari':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-01 00:00:00'),
                    "penjualan.created_at[<=]" => date('Y-m-d 23:59:59'),
                ];

            case '1-bulan-lalu':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-01 00:00:00', strtotime('-1 month')),
                    "penjualan.created_at[<=]" => date('Y-m-t 23:59:59', strtotime('-1 month')),
                ];

            case '2-bulan-lalu':
                return [
                    "penjualan.created_at[>=]" => date('Y-m-01 00:00:00', strtotime('-2 month')),
                    "penjualan.created_at[<=]" => date('Y-m-t 23:59:59', strtotime('-2 month')),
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

            // =====================================================
            // 🔥 1. RINGKASAN
            // =====================================================

            $totalTransaksi = $db->count(
                'penjualan',
                $where,
            );

            $totalPenjualan = $db->sum(
                'penjualan',
                'total_harga',
                $where,
            );

            // =====================================================
            // 🔥 2. AMBIL DETAIL PENJUALAN
            // =====================================================

            $rows = $db->select(
                'detail_penjualan',
                [
                    '[>]barang' => [
                        'id_barang' => 'id',
                    ],

                    '[>]penjualan' => [
                        'id_penjualan' => 'id',
                    ],
                ],
                [
                    'detail_penjualan.id_barang',
                    'barang.nama',
                    'detail_penjualan.jumlah',
                ],
                $where,
            );

            // =====================================================
            // 🔥 3. GROUP BARANG
            // =====================================================

            $clean = [];

            foreach ($rows as $row) {

                $id = (int) (
                    $row['id_barang'] ?? 0
                );

                $nama = trim(
                    $row['nama'] ?? '',
                );

                if ($nama === '') {
                    $nama = 'Barang Tidak Diketahui';
                }

                $jumlah = (int) (
                    $row['jumlah'] ?? 0
                );

                if (!isset($clean[$id])) {

                    $clean[$id] = [
                        'id_barang' => $id,
                        'nama_barang' => $nama,
                        'total_terjual' => 0,
                    ];
                }

                $clean[$id]['total_terjual'] += $jumlah;
            }

            $penjualan = array_values($clean);

            // =====================================================
            // 🔥 4. SORT BARANG TERLARIS
            // =====================================================

            usort(
                $penjualan,
                fn($a, $b)
                => $b['total_terjual'] <=> $a['total_terjual'],
            );

            // =====================================================
            // 🔥 5. DERIVED DATA
            // =====================================================

            $totalItem = array_sum(
                array_column(
                    $penjualan,
                    'total_terjual',
                ),
            );

            $avg = $totalTransaksi
                ? (int) (
                    $totalPenjualan
                    / $totalTransaksi
                )
                : 0;

            $top = $penjualan[0] ?? null;

            $least = !empty($penjualan)
                ? $penjualan[
                    count($penjualan) - 1
                ]
                : null;

            // =====================================================
            // 🔥 6. DATA TRANSAKSI + PEMBELI
            // =====================================================

            $transaksiRows = $db->select(
                'penjualan',
                [
                    '[>]pembeli' => [
                        'id_pembeli' => 'id',
                    ],
                ],
                [
                    'penjualan.id',
                    'penjualan.total_harga',
                    'pembeli.nama(nama_pelanggan)',
                ],
                $where,
            );

            // =====================================================
            // 🔥 7. GROUP PEMBELI
            // =====================================================

            $pembeliSetia = [];
            $pelangganSultan = [];

            foreach ($transaksiRows as $trx) {

                $nama = trim(
                    $trx['nama_pelanggan'] ?? '',
                );

                if ($nama === '') {
                    $nama = 'Pelanggan Umum';
                }

                $totalBayar = (int) (
                    $trx['total_harga'] ?? 0
                );

                // =========================================
                // 🔥 PEMBELI SETIA
                // =========================================

                if (!isset($pembeliSetia[$nama])) {

                    $pembeliSetia[$nama] = [
                        'nama_pelanggan' => $nama,
                        'jumlah_transaksi' => 0,
                    ];
                }

                $pembeliSetia[$nama]['jumlah_transaksi']++;

                // =========================================
                // 🔥 PELANGGAN SULTAN
                // =========================================

                if (!isset($pelangganSultan[$nama])) {

                    $pelangganSultan[$nama] = [
                        'nama_pelanggan' => $nama,
                        'total_belanja' => 0,
                    ];
                }

                $pelangganSultan[$nama]['total_belanja'] += $totalBayar;
            }

            // =====================================================
            // 🔥 8. SORT PEMBELI SETIA
            // =====================================================

            $pembeliSetia = array_values(
                $pembeliSetia,
            );

            usort(
                $pembeliSetia,
                fn($a, $b)
                => $b['jumlah_transaksi'] <=> $a['jumlah_transaksi'],
            );

            $topPembeliSetia = array_slice(
                $pembeliSetia,
                0,
                3,
            );

            // =====================================================
            // 🔥 9. SORT PELANGGAN SULTAN
            // =====================================================

            $pelangganSultan = array_values(
                $pelangganSultan,
            );

            usort(
                $pelangganSultan,
                fn($a, $b)
                => $b['total_belanja'] <=> $a['total_belanja'],
            );

            $topPelangganSultan = array_slice(
                $pelangganSultan,
                0,
                3,
            );

            // =====================================================
            // 🔥 10. TOP 3 BARANG TERLARIS
            // =====================================================

            $topBarangTerlaris = array_slice(
                $penjualan,
                0,
                3,
            );

            // =====================================================
            // 🔥 11. RETURN
            // =====================================================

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

                'top' => [

                    'pembeli_setia' => $topPembeliSetia,

                    'pelanggan_sultan' => $topPelangganSultan,

                    'barang_terlaris' => $topBarangTerlaris,
                ],
            ];

        } catch (Exception $e) {

            return [

                'ringkasan' => [
                    'total_transaksi' => 0,
                    'total_penjualan' => 0,
                    'rata_rata' => 0,
                    'total_item' => 0,
                ],

                'penjualan' => [],

                'insight' => [
                    'terlaris' => null,
                    'kurang_laku' => null,
                ],

                'top' => [
                    'pembeli_setia' => [],
                    'pelanggan_sultan' => [],
                    'barang_terlaris' => [],
                ],

                'error' => $e->getMessage(),
            ];
        }
    }
}
