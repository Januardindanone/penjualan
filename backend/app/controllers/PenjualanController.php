<?php

class PenjualanController
{
    public static function store()
    {
        $data = Flight::request()->data->getData();

        // VALIDASI DASAR
        if (empty($data['barang']) || count($data['barang']) === 0) {
            Flight::json([
                'status' => 'error',
                'message' => 'Minimal 1 barang harus ada',
            ], 400);
            return;
        }

        if (empty($data['id_user'])) {
            Flight::json([
                'status' => 'error',
                'message' => 'User tidak valid',
            ], 400);
            return;
        }

        try {
            $id = Penjualan::createFull($data);

            Flight::json([
                'status' => 'success',
                'message' => 'Penjualan berhasil disimpan',
                'id' => $id,
            ]);
        } catch (Exception $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 400);
        }
    }
    public static function penjualan($filter)
    {
        $data = Penjualan::getPenjualan($filter);

        Flight::json([
            'status' => 'success',
            'data' => $data,
        ]);
    }

    public static function ringkasan($filter)
    {
        $data = Penjualan::getRingkasan($filter);

        Flight::json([
            'status' => 'success',
            'data' => $data,
        ]);
    }
}
