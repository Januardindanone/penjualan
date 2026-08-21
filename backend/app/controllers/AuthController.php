<?php

class AuthController
{
    public static function login()
    {
        $data = Flight::request()->data;

        if (empty($data->username) || empty($data->password)) {
            Flight::json([
                'status' => 'error',
                'message' => 'Username dan password wajib diisi',
            ], 400);
            return;
        }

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

    public static function refresh()
    {
        $data = Flight::request()->data;

        if (empty($data->refresh_token)) {
            Flight::json([
                'status' => 'error',
                'message' => 'Refresh token wajib diisi',
            ], 400);
            return;
        }

        $result = AuthService::refresh($data->refresh_token);

        if (isset($result['error'])) {
            Flight::json($result, 401);
            return;
        }

        Flight::json($result);
    }

    public static function logout()
    {
        $data = Flight::request()->data;

        if (!empty($data->refresh_token)) {
            AuthService::revokeRefreshToken($data->refresh_token);
        }

        Flight::json([
            'status' => 'success',
        ]);
    }
}
