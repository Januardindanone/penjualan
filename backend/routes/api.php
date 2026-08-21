<?php

function protectedRoute($callback)
{
    return function (...$params) use ($callback) {
        authMiddleware();
        return call_user_func_array($callback, $params);
    };
}

Flight::route('POST /api/login', ['AuthController', 'login']);
Flight::route('POST /api/refresh', ['AuthController', 'refresh']);
Flight::route('POST /api/logout', ['AuthController', 'logout']);


// ======================
// PROTECTED ROUTES
// ======================

Flight::route('GET /api/barang', protectedRoute(['BarangController', 'index']));
Flight::route('GET /api/barang/sync', protectedRoute(['BarangController', 'sync']));
Flight::route('POST /api/barang/sync/pull', protectedRoute(['BarangController', 'syncPull']));
Flight::route('POST /api/barang/sync/push', protectedRoute(['BarangController', 'syncPush']));
Flight::route('POST /api/barang', protectedRoute(['BarangController', 'store']));
Flight::route('POST /api/update-barang/@id', protectedRoute(['BarangController', 'update']));
Flight::route('POST /api/delete-barang/@id', protectedRoute(['BarangController', 'delete']));

Flight::route('GET /api/harga-spesial/@id_barang', protectedRoute(['HargaSpesialController', 'index']));
Flight::route('POST /api/create-harga-spesial/@id_barang', protectedRoute(['HargaSpesialController', 'store']));
Flight::route('POST /api/delete-harga-spesial/@id', protectedRoute(['HargaSpesialController', 'delete']));

Flight::route('GET /api/pembeli', protectedRoute(['PembeliController', 'index']));
Flight::route('POST /api/penjualan', protectedRoute(['PenjualanController', 'store']));
Flight::route('GET /api/utang', protectedRoute(['UtangController', 'index']));
Flight::route('POST /api/bayar-utang', protectedRoute(['UtangController', 'bayar']));
Flight::route('GET /api/dashboard', protectedRoute(['DashboardController', 'index']));


// ======================
// ERROR HANDLER (opsional tapi bagus)
// ======================
Flight::map('error', function (Throwable $e) {
    Flight::json([
        'status' => 'error',
        'message' => $e->getMessage(),
    ], 500);
});
