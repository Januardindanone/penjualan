<?php

require __DIR__ . '/../app/helpers/env.php';

error_reporting(E_ALL);
ini_set('display_errors', is_production() ? '0' : '1');
ini_set('log_errors', '1');

require __DIR__ . '/../vendor/autoload.php';

// ======================
// AUTOLOAD (Controller, Model, Service, Middleware)
// ======================
spl_autoload_register(function ($class) {
    $paths = [
        __DIR__ . '/../app/controllers/' . $class . '.php',
        __DIR__ . '/../app/models/' . $class . '.php',
        __DIR__ . '/../app/services/' . $class . '.php',
    ];

    foreach ($paths as $file) {
        if (file_exists($file)) {
            require $file;
            return;
        }
    }
});

// ======================
// LOAD CONFIG
// ======================
require __DIR__ . '/../config/database.php';
require __DIR__ . '/../app/middleware/auth.php';
// ======================
// CORS HANDLER (WAJIB)
// ======================
Flight::before('start', function () {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowedOrigins = array_filter(
        array_map(
            'trim',
            explode(',', env_value('CORS_ALLOWED_ORIGINS', 'http://127.0.0.1:5173,http://127.0.0.1:5174,http://localhost:5173,http://localhost:5174')),
        ),
    );

    $isHttps = (
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
    );

    if (env_bool('FORCE_HTTPS', false) && !$isHttps) {
        Flight::json([
            'status' => 'error',
            'message' => 'HTTPS wajib digunakan',
        ], 403);
        exit;
    }

    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: no-referrer');

    if ($origin && in_array($origin, $allowedOrigins, true)) {
        header("Access-Control-Allow-Origin: {$origin}");
        header('Vary: Origin');
    }

    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    header("Access-Control-Allow-Credentials: true");

    // 🔥 penting: handle preflight
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
});

// ======================
// LOAD ROUTES (TERAKHIR)
// ======================
require __DIR__ . '/../routes/api.php';

// ======================
// START APP
// ======================
Flight::start();
