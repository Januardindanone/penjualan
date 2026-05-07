<?php

class Barang
{
    public static function all($offset = null, $limit = null)
    {
        $db = Flight::get('db');

        $search = trim($_GET['search'] ?? '');

        $where = [
            'ORDER' => [
                'id' => 'DESC',
            ],
        ];

        // FUZZY SEARCH
        if ($search !== '') {

            $search = strtolower($search);

            // hapus spasi
            $search = str_replace(' ', '', $search);

            // grm -> %g%r%m%
            $chars = preg_split('//u', $search, -1, PREG_SPLIT_NO_EMPTY);

            $pattern = '%' . implode('%', $chars) . '%';

            $where['nama[~]'] = $pattern;
        }

        // LIMIT
        if ($limit !== null) {
            $where['LIMIT'] = [$offset ?? 0, $limit];
        }

        $data = $db->select('barang', ['id', 'nama', 'harga'], $where);

        return array_map(function ($item) {
            $item['nama'] = strtoupper($item['nama']);
            return $item;
        }, $data);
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
