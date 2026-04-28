<?php

// ======================
// TEST ROUTE
// ======================
Flight::route('/', function () {
    echo 'API is running';
});

Flight::route('GET /api/test', function () {
    Flight::json([
        'status' => 'success',
        'message' => 'API berjalan',
    ]);
});


// ======================
// USER ROUTES (contoh)
// ======================
Flight::route('GET /api/barang', ['BarangController', 'index']);
Flight::route('GET /api/users/@id', ['UserController', 'show']);
Flight::route('POST /api/users', ['UserController', 'store']);
Flight::route('PUT /api/users/@id', ['UserController', 'update']);
Flight::route('DELETE /api/users/@id', ['UserController', 'delete']);


// ======================
// ERROR HANDLER (opsional tapi bagus)
// ======================
Flight::map('error', function (Throwable $e) {
    Flight::json([
        'status' => 'error',
        'message' => $e->getMessage(),
    ], 500);
});
