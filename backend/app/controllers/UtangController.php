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
        $user = currentUser();

        try {
            $id_penjualan = RequestValidator::positiveInt($data['id_penjualan'] ?? null, 'id_penjualan');
            $jumlah = RequestValidator::positiveNumber($data['jumlah_bayar'] ?? null, 'jumlah_bayar');
            $id_user = (int) ($user->user_id ?? 0);

            if (!$id_user) {
                throw new InvalidArgumentException('User tidak valid');
            }
        } catch (InvalidArgumentException $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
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
