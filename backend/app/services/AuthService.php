<?php

use Firebase\JWT\JWT;

class AuthService
{
    public static function login($username, $password)
    {
        $config = require __DIR__ . '/../../config/jwt.php';

        $user = User::findByUsername($username);

        if (!$user) {
            return ['error' => 'User tidak ditemukan'];
        }

        if (!password_verify($password, $user['password'])) {
            return ['error' => 'Password salah'];
        }

        $payload = [
            'iss' => $config['issuer'],
            'iat' => time(),
            'exp' => time() + $config['expire'],
            'user_id' => $user['id'],
            'username' => $user['username'],
            'role' => $user['role'],
        ];
        try {
            $token = JWT::encode($payload, $config['secret'], 'HS256');
        } catch (Throwable $e) {
            return [
                'error' => 'JWT encode gagal',
                'detail' => $e->getMessage(),
            ];
        }
        //        $token = JWT::encode($payload, $config['secret'], 'HS256');

        return [
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'nama' => $user['nama'],
                'username' => $user['username'],
                'role' => $user['role'],
            ],
        ];
    }
}
