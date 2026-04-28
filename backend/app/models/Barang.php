<?php

class Barang
{
    public static function all($offset = 0)
    {
        $db = Flight::get('db');

        return $db->select('barang', [
            'nama',
            'harga',
        ], [
            'LIMIT' => [$offset, 20],
        ]);
    }

    public static function create($name)
    {
        $db = Flight::get('db');

        $db->insert('users', [
            'name' => $name,
        ]);

        return $db->id();
    }

}
