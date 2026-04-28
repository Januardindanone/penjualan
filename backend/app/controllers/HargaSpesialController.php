<?php

class HargaSpesialController
{
    // GET /harga-spesial/{id_barang}
    public static function index($id_barang)
    {
        $data = HargaSpesial::getByBarang($id_barang);

        Flight::json([
            'status' => 'success',
            'data' => $data,
        ]);
    }

    // POST /harga-spesial/{id_barang}
    public static function store($id_barang)
    {
        $data = Flight::request()->data->getData();

        if (empty($data['jumlah_minimal']) || empty($data['harga_total'])) {
            Flight::json([
                'status' => 'error',
                'message' => 'jumlah_minimal dan harga_total wajib diisi',
            ], 400);
            return;
        }

        $result = HargaSpesial::create(
            $id_barang,
            (int) $data['jumlah_minimal'],
            (int) $data['harga_total'],
        );

        if (!$result) {
            Flight::json([
                'status' => 'error',
                'message' => 'jumlah minimal sudah ada',
            ], 400);
            return;
        }

        Flight::json([
            'status' => 'success',
            'message' => 'Harga spesial berhasil ditambahkan',
        ]);
    }

    // DELETE /harga-spesial/{id}
    public static function delete($id)
    {
        $result = HargaSpesial::delete($id);

        if (!$result) {
            Flight::json([
                'status' => 'error',
                'message' => 'Data tidak ditemukan',
            ], 404);
            return;
        }

        Flight::json([
            'status' => 'success',
            'message' => 'Harga spesial berhasil dihapus',
        ]);
    }

}
