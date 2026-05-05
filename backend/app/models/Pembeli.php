<?php

class Pembeli
{
    public static function all()
    {
        $db = Flight::get('db');

        return $db->select('pembeli', [
            'id',
            'nama',
        ]);
    }
}
