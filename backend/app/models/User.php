<?php

class User
{
    public static function findByUsername($username)
    {
        $db = Flight::get('db');

        return $db->get('user', [
            'id',
            'nama',
            'username',
            'password',
            'role',
        ], [
            'username' => $username,
        ]);
    }
}
