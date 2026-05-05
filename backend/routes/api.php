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
Flight::route('POST /api/barang', ['BarangController', 'store']);
Flight::route('DELETE /api/barang/@id', ['BarangController', 'delete']);
Flight::route('PUT /api/barang/@id', ['BarangController', 'update']);
Flight::route('GET /api/harga-spesial/@id_barang', ['HargaSpesialController', 'index']);
Flight::route('POST /api/harga-spesial/@id_barang', ['HargaSpesialController', 'store']);
Flight::route('DELETE /api/harga-spesial/@id', ['HargaSpesialController', 'delete']);
Flight::route('GET /api/pembeli', ['PembeliController', 'index']);
Flight::route('POST /api/penjualan', ['PenjualanController', 'store']);
Flight::route('GET /api/utang', ['UtangController', 'index']);
Flight::route('POST /api/bayar-utang', ['UtangController', 'bayar']);
Flight::route('GET /api/dashboard', ['DashboardController', 'index']);
// ======================
// ERROR HANDLER (opsional tapi bagus)
// ======================
Flight::map('error', function (Throwable $e) {
    Flight::json([
        'status' => 'error',
        'message' => $e->getMessage(),
    ], 500);
});
