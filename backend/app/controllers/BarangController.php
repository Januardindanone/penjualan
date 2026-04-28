<?php

class BarangController
{
    public static function index()
    {
        $barang = Barang::all();

        Flight::json([
            'status' => 'success',
            'data' => $barang,
        ]);
    }

    public static function store()
    {
        $data = Flight::request()->data->getData();

        if (empty($data['name'])) {
            Flight::halt(400, 'Name wajib');
        }

        $id = User::create($data['name']);

        Flight::json([
            'status' => 'success',
            'id' => $id,
        ]);
    }

}
