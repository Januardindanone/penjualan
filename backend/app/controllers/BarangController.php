<?php

class BarangController
{
    public static function index()
    {
        $offset = Flight::request()->query['offset'] ?? null;
        $limit = Flight::request()->query['limit'] ?? null;

        $barang = Barang::all(
            $offset !== null ? (int) $offset : null,
            $limit !== null ? (int) $limit : null,
        );

        Flight::json([
            'status' => 'success',
            'data' => $barang,
        ]);
    }
    public static function store()
    {
        $data = Flight::request()->data->getData();

        if (empty($data['nama']) || empty($data['harga'])) {
            Flight::halt(400, 'nama dan harga wajib diisi');
        }
        $id = Barang::create($data['nama'], $data['harga']);
        Flight::json([
            'status' => 'success',
            'id' => $id,
        ]);
    }
    public static function delete($id)
    {
        $result = Barang::delete($id);

        if (!$result) {
            Flight::json([
                'status' => 'failed',
                'message' => 'Barang tidak ditemukan',
            ], 404);
            return;
        }

        Flight::json([
            'status' => 'success',
            'message' => 'Barang berhasil dihapus',
        ]);
    }
    public static function update($id)
    {
        $data = Flight::request()->data->getData();

        // validasi
        if (empty($data['nama']) || empty($data['harga'])) {
            Flight::json([
                'status' => 'error',
                'message' => 'nama dan harga wajib diisi',
            ], 400);
            return;
        }

        $result = Barang::update($id, $data['nama'], $data['harga']);

        if (!$result) {
            Flight::json([
                'status' => 'error',
                'message' => 'Barang tidak ditemukan',
            ], 404);
            return;
        }

        Flight::json([
            'status' => 'success',
            'message' => 'Barang berhasil diupdate',
        ]);
    }
}
