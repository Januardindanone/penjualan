<?php

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

function authMiddleware()
{
    $headers = getallheaders();

    // 🔥 ambil Authorization header dengan fallback lengkap
    $authHeader
        = $headers['Authorization']
        ?? $headers['authorization']
        ?? $_SERVER['HTTP_AUTHORIZATION']
        ?? null;

    if (!$authHeader) {
        Flight::json([
            'status' => 'error',
            'message' => 'Authorization header tidak ditemukan',
        ], 401);
        exit;
    }

    $token = str_replace('Bearer ', '', $authHeader);

    $config = require __DIR__ . '/../../config/jwt.php';

    try {
        $decoded = JWT::decode(
            $token,
            new Key($config['secret'], 'HS256'),
        );

        // 🔥 simpan user
        Flight::set('user', $decoded);

    } catch (Throwable $e) {
        Flight::json([
            'status' => 'error',
            'message' => 'Token tidak valid',
            'detail' => $e->getMessage(),
        ], 401);
        exit;
    }
}
