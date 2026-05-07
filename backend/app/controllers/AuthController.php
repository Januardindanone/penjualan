<?php

class AuthController
{
    public static function login()
    {
        $data = Flight::request()->data;

        $result = AuthService::login(
            $data->username,
            $data->password,
        );

        if (isset($result['error'])) {
            Flight::json($result, 401);
            return;
        }

        Flight::json($result);
    }
}
