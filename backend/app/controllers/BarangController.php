<?php

class BarangController
{
    // FULL SNAPSHOT
    public static function index()
    {
        $barang = Barang::all();

        Flight::json([
            'status' => 'success',

            'data' => $barang,
        ]);
    }

    // DELTA SYNC
    public static function sync()
    {
        $since = (int) (
            Flight::request()
                ->query['since']
            ?? 0
        );
        $limit = min(
            500,
            max(
                1,
                (int) (
                    Flight::request()
                        ->query['limit']
                    ?? 100
                ),
            ),
        );

        $items = Barang::sync($since, $limit);

        $latestRevision = $since;

        if (!empty($items)) {

            $latestRevision = max(
                array_column(
                    $items,
                    'revision',
                ),
            );
        }

        Flight::json([
            'status' => 'success',

            'latest_revision'
                => $latestRevision,

            'data' => $items,
        ]);
    }

    public static function syncPull()
    {
        $data = Flight::request()
            ->data
            ->getData();
        $checkpoint = $data['checkpoint'] ?? null;
        $limit = min(500, max(1, (int) ($data['batchSize'] ?? 100)));
        $result = Barang::syncByCheckpoint($checkpoint, $limit);

        Flight::json($result);
    }

    public static function syncPush()
    {
        $rows = Flight::request()
            ->data
            ->getData();

        if (!is_array($rows)) {
            Flight::json([
                'status' => 'error',
                'message' => 'Payload sync tidak valid',
            ], 400);
            return;
        }

        $conflicts = Barang::pushChanges($rows);

        Flight::json($conflicts);
    }

    // CREATE
    public static function store()
    {
        try {
            $data = Flight::request()
                ->data
                ->getData();

            $nama = RequestValidator::requiredString($data['nama'] ?? '', 'nama');
            $harga = RequestValidator::positiveNumber($data['harga'] ?? null, 'harga');

            $item = Barang::create(
                $nama,
                $harga,
            );

            Flight::json([
                'status' => 'success',

                'item' => $item,
            ]);
        } catch (InvalidArgumentException $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 400);
            return;
        }
    }

    // UPDATE
    public static function update($id)
    {
        try {
            $id = RequestValidator::positiveInt($id, 'id barang');
            $data = Flight::request()
                ->data
                ->getData();

            $nama = RequestValidator::requiredString($data['nama'] ?? '', 'nama');
            $harga = RequestValidator::positiveNumber($data['harga'] ?? null, 'harga');

            $item = Barang::update(
                $id,
                $nama,
                $harga,
            );
        } catch (InvalidArgumentException $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 400);
            return;
        }

        if (!$item) {

            Flight::json([
                'status' => 'error',

                'message'
                    => 'Barang tidak ditemukan',
            ], 404);

            return;
        }

        Flight::json([
            'status' => 'success',

            'item' => $item,
        ]);
    }

    // DELETE
    public static function delete($id)
    {
        try {
            $id = RequestValidator::positiveInt($id, 'id barang');
        } catch (InvalidArgumentException $e) {
            Flight::json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 400);
            return;
        }

        $item = Barang::delete($id);

        if (!$item) {

            Flight::json([
                'status' => 'error',

                'message'
                    => 'Barang tidak ditemukan',
            ], 404);

            return;
        }

        Flight::json([
            'status' => 'success',

            'item' => $item,
        ]);
    }
}
