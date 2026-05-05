<?php

class UtangController
{
    // 🔥 GET /utang
    public static function index()
    {
        try {
            $data = Utang::all();

            Flight::json([
                'status' => 'success',
                'data' => $data,
            ]);
        } catch (Exception $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // 🔥 POST /utang/bayar
    public static function bayar()
    {
        $data = Flight::request()->data->getData();

        $id_penjualan = $data['id_penjualan'] ?? null;
        $jumlah = $data['jumlah_bayar'] ?? 0;
        $id_user = $data['id_user'] ?? 1; // fallback

        if (!$id_penjualan || $jumlah <= 0) {
            Flight::json([
                'status' => 'error',
                'message' => 'Data tidak valid',
            ], 400);
            return;
        }

        try {
            Utang::bayar($id_penjualan, $id_user, $jumlah);

            Flight::json([
                'status' => 'success',
                'message' => 'Pembayaran berhasil',
            ]);
        } catch (Exception $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}
