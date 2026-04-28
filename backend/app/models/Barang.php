<?php

class Barang
{
    public static function all($offset = 0, $limit = 25)
    {
        $db = Flight::get('db');
        $search = $_GET['search'] ?? '';

        return $db->select('barang', [
            'id',
            'nama',
            'harga',
        ], [
            'nama[~]' => $search,
            'ORDER' => [
                'nama' => 'ASC',
                'id' => 'ASC',
            ],
            'LIMIT' => [$offset, $limit],
        ]);
    }

    public static function create($nama, $harga)
    {
        $db = Flight::get('db');

        $db->insert('barang', [
            'nama' => $nama,
            'harga' => $harga,
        ]);

        return $db->id();
    }
    public static function delete($id)
    {
        $db = Flight::get('db');

        $exists = $db->get('barang', 'id', ['id' => $id]);

        if (!$exists) {
            return false;
        }

        $db->delete('barang', ['id' => $id]);

        return true;
    }

    public static function update($id, $nama, $harga)
    {
        $db = Flight::get('db');

        // cek apakah data ada
        $exists = $db->get('barang', 'id', ['id' => $id]);

        if (!$exists) {
            return false;
        }

        $db->update('barang', [
            'nama' => $nama,
            'harga' => $harga,
        ], [
            'id' => $id,
        ]);

        return true;
    }
}
