<?php

class PembeliController
{
    public static function index()
    {
        $pembeli = Pembeli::all();

        Flight::json([
            'status' => 'success',
            'data' => $pembeli,
        ]);
    }
}
