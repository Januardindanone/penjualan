<?php

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthService
{
    private static function buildToken($user, $type, $ttl)
    {
        $config = require __DIR__ . '/../../config/jwt.php';

        $payload = [
            'iss' => $config['issuer'],
            'iat' => time(),
            'exp' => time() + $ttl,
            'type' => $type,
            'user_id' => $user['id'],
            'username' => $user['username'],
            'role' => $user['role'],
        ];

        return JWT::encode($payload, $config['secret'], 'HS256');
    }

    private static function userPayload($user)
    {
        return [
            'id' => $user['id'],
            'nama' => $user['nama'],
            'username' => $user['username'],
            'role' => $user['role'],
        ];
    }

    private static function refreshHash($token)
    {
        return hash('sha256', $token);
    }

    private static function issueRefreshToken($user, $deviceId = null)
    {
        $config = require __DIR__ . '/../../config/jwt.php';

        if (!SchemaService::hasTable('refresh_tokens')) {
            return self::buildToken($user, 'refresh', $config['refresh_expire']);
        }

        $db = Flight::get('db');
        $token = bin2hex(random_bytes(32));
        $db->insert('refresh_tokens', [
            'user_id' => $user['id'],
            'token_hash' => self::refreshHash($token),
            'device_id' => $deviceId,
            'user_agent' => substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 255),
            'ip_address' => $_SERVER['REMOTE_ADDR'] ?? null,
            'expires_at' => date('Y-m-d H:i:s', time() + $config['refresh_expire']),
        ]);

        return $token;
    }

    public static function cleanupExpiredRefreshTokens()
    {
        if (!SchemaService::hasTable('refresh_tokens')) {
            return;
        }

        $db = Flight::get('db');
        $db->delete('refresh_tokens', [
            'expires_at[<]' => date('Y-m-d H:i:s', strtotime('-7 days')),
        ]);
    }

    public static function login($username, $password)
    {
        $user = User::findByUsername($username);

        if (!$user || !password_verify($password, $user['password'])) {
            return ['error' => 'Username atau password salah'];
        }

        $config = require __DIR__ . '/../../config/jwt.php';

        try {
            $token = self::buildToken($user, 'access', $config['expire']);
            $refreshToken = self::issueRefreshToken($user, $_SERVER['HTTP_X_DEVICE_ID'] ?? null);
        } catch (Throwable $e) {
            return [
                'error' => 'JWT encode gagal',
            ];
        }

        return [
            'token' => $token,
            'refresh_token' => $refreshToken,
            'user' => self::userPayload($user),
        ];
    }

    public static function refresh($refreshToken)
    {
        $config = require __DIR__ . '/../../config/jwt.php';

        try {
            self::cleanupExpiredRefreshTokens();

            if (!SchemaService::hasTable('refresh_tokens')) {
                $decoded = JWT::decode(
                    $refreshToken,
                    new Key($config['secret'], 'HS256'),
                );

                if (($decoded->iss ?? null) !== $config['issuer'] || ($decoded->type ?? null) !== 'refresh') {
                    return ['error' => 'Refresh token tidak valid'];
                }

                $user = User::findByUsername($decoded->username ?? '');

                if (!$user) {
                    return ['error' => 'User tidak ditemukan'];
                }

                return [
                    'token' => self::buildToken($user, 'access', $config['expire']),
                    'refresh_token' => self::buildToken($user, 'refresh', $config['refresh_expire']),
                    'user' => self::userPayload($user),
                ];
            }

            $db = Flight::get('db');
            $hash = self::refreshHash($refreshToken);
            $row = $db->get('refresh_tokens', '*', [
                'token_hash' => $hash,
            ]);

            if (
                !$row
                || $row['revoked_at']
                || strtotime($row['expires_at']) <= time()
            ) {
                return ['error' => 'Refresh token tidak valid'];
            }

            $user = $db->get('user', [
                'id',
                'nama',
                'username',
                'role',
            ], [
                'id' => $row['user_id'],
            ]);

            if (!$user) {
                return ['error' => 'User tidak ditemukan'];
            }

            $newRefreshToken = self::issueRefreshToken($user, $row['device_id'] ?? null);
            $db->update('refresh_tokens', [
                'revoked_at' => date('Y-m-d H:i:s'),
                'replaced_by_hash' => self::refreshHash($newRefreshToken),
            ], [
                'id' => $row['id'],
            ]);

            return [
                'token' => self::buildToken($user, 'access', $config['expire']),
                'refresh_token' => $newRefreshToken,
                'user' => self::userPayload($user),
            ];
        } catch (Throwable $e) {
            return ['error' => 'Refresh token tidak valid'];
        }
    }

    public static function revokeRefreshToken($refreshToken)
    {
        if (!SchemaService::hasTable('refresh_tokens')) {
            return true;
        }

        $db = Flight::get('db');
        $db->update('refresh_tokens', [
            'revoked_at' => date('Y-m-d H:i:s'),
        ], [
            'token_hash' => self::refreshHash($refreshToken),
            'revoked_at' => null,
        ]);

        return true;
    }
}
