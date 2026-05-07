<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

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
    header("Access-Control-Allow-Origin: *");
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
