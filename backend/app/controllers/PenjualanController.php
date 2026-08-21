<?php

class PenjualanController
{
    public static function store()
    {
        $data = Flight::request()->data->getData();
        $user = currentUser();

        try {
            if (empty($data['barang']) || !is_array($data['barang'])) {
                throw new InvalidArgumentException('Minimal 1 barang harus ada');
            }

            foreach ($data['barang'] as $index => $item) {
                RequestValidator::positiveInt($item['id'] ?? null, "barang[{$index}].id");
                RequestValidator::positiveInt($item['jumlah'] ?? null, "barang[{$index}].jumlah");
                RequestValidator::positiveNumber($item['harga'] ?? null, "barang[{$index}].harga");
                RequestValidator::positiveNumber($item['total'] ?? null, "barang[{$index}].total");
            }

            $data['id_user'] = (int) ($user->user_id ?? 0);
            $data['total'] = RequestValidator::positiveNumber($data['total'] ?? null, 'total');
            $data['jumlah_bayar'] = RequestValidator::nonNegativeNumber($data['jumlah_bayar'] ?? 0, 'jumlah_bayar');
            $data['utang'] = !empty($data['utang']);

            if (!$data['id_user']) {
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
