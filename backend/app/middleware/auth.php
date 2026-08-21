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

    if (!preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches)) {
        Flight::json([
            'status' => 'error',
            'message' => 'Format Authorization tidak valid',
        ], 401);
        exit;
    }

    $token = trim($matches[1]);

    $config = require __DIR__ . '/../../config/jwt.php';

    try {
        $decoded = JWT::decode(
            $token,
            new Key($config['secret'], 'HS256'),
        );

        if (($decoded->iss ?? null) !== $config['issuer']) {
            throw new Exception('Issuer tidak valid');
        }

        if (($decoded->type ?? 'access') !== 'access') {
            throw new Exception('Token bukan access token');
        }

        // 🔥 simpan user
        Flight::set('user', $decoded);

    } catch (Throwable $e) {
        $payload = [
            'status' => 'error',
            'message' => 'Token tidak valid',
        ];

        if (!is_production()) {
            $payload['detail'] = $e->getMessage();
        }

        Flight::json($payload, 401);
        exit;
    }
}

function currentUser()
{
    return Flight::get('user');
}

function requireRole($roles)
{
    $user = currentUser();
    $allowed = is_array($roles) ? $roles : [$roles];

    if (!$user || !in_array($user->role ?? null, $allowed, true)) {
        Flight::json([
            'status' => 'error',
            'message' => 'Akses ditolak',
        ], 403);
        exit;
    }
}
