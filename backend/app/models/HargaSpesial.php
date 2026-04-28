<?php

class HargaSpesial
{
    public static function getByBarang($id_barang)
    {
        $db = Flight::get('db');

        return $db->select('harga_spesial', [
            'id',
            'jumlah_minimal',
            'harga_total',
        ], [
            'id_barang' => $id_barang,
            'ORDER' => ['jumlah_minimal' => 'ASC'],
        ]);
    }

    public static function create($id_barang, $jumlah_minimal, $harga_total)
    {
        $db = Flight::get('db');

        // Cek duplicate jumlah_minimal
        $exists = $db->get('harga_spesial', 'id', [
            'id_barang' => $id_barang,
            'jumlah_minimal' => $jumlah_minimal,
        ]);

        if ($exists) {
            return false;
        }

        $db->insert('harga_spesial', [
            'id_barang' => $id_barang,
            'jumlah_minimal' => $jumlah_minimal,
            'harga_total' => $harga_total,
        ]);

        return $db->id();
    }

    public static function delete($id)
    {
        $db = Flight::get('db');

        $exists = $db->get('harga_spesial', 'id', ['id' => $id]);

        if (!$exists) {
            return false;
        }

        $db->delete('harga_spesial', ['id' => $id]);

        return true;
    }

}
