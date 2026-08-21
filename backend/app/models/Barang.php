<?php

class Barang
{
    private static function columns()
    {
        $columns = ['id', 'nama', 'harga', 'revision', 'deleted_at'];

        foreach (['client_id', 'server_id', 'version', 'stok', 'updated_at'] as $column) {
            if ($column === 'server_id') {
                continue;
            }

            if (SchemaService::hasColumn('barang', $column)) {
                $columns[] = $column;
            }
        }

        return $columns;
    }

    // FORMAT ITEM
    private static function format($item)
    {
        if (!$item) {
            return null;
        }

        $item['nama'] = strtoupper(
            $item['nama'],
        );

        $item['server_id'] = (int) $item['id'];
        $item['id'] = (string) ($item['client_id'] ?? $item['id']);
        $item['client_id'] = $item['id'];
        $item['harga'] = (float) $item['harga'];
        $item['revision'] = (int) ($item['revision'] ?? 0);
        $item['version'] = (int) ($item['version'] ?? $item['revision']);
        $item['stok'] = (int) ($item['stok'] ?? 0);
        $item['updated_at'] = $item['updated_at'] ?? date('Y-m-d H:i:s');

        return $item;
    }

    private static function findRawByClientId($clientId)
    {
        $db = Flight::get('db');
        $where = SchemaService::hasColumn('barang', 'client_id')
            ? ['client_id' => (string) $clientId]
            : ['id' => (int) $clientId];

        return $db->get('barang', self::columns(), $where);
    }

    private static function logConflict($clientId, $clientState, $serverState, $resolution)
    {
        if (!SchemaService::hasTable('sync_conflicts')) {
            return;
        }

        $db = Flight::get('db');
        $db->insert('sync_conflicts', [
            'entity' => 'barang',
            'client_id' => (string) $clientId,
            'client_state' => json_encode($clientState),
            'server_state' => json_encode($serverState),
            'resolution' => $resolution,
        ]);
    }

    // FIND ONE
    public static function find($id)
    {
        $db = Flight::get('db');

        $item = $db->get(
            'barang',
            [
                'id',
                'nama',
                'harga',
                'revision',
                'deleted_at',
            ],
            [
                'id' => $id,
            ],
        );

        return self::format($item);
    }

    // FULL SNAPSHOT
    public static function all()
    {
        $db = Flight::get('db');

        $data = $db->select(
            'barang',
            self::columns(),
            [
                'deleted_at' => null,

                'ORDER' => [
                    'id' => 'DESC',
                ],
            ],
        );

        return array_map(
            [self::class, 'format'],
            $data,
        );
    }

    // DELTA SYNC
    public static function sync(
        $since = 0,
        $limit = 100,
    ) {
        $db = Flight::get('db');

        $data = $db->select(
            'barang',
            self::columns(),
            [
                'revision[>]' => $since,

                'ORDER' => [
                    'revision' => 'ASC',
                ],

                'LIMIT' => $limit,
            ],
        );

        return array_map(
            [self::class, 'format'],
            $data,
        );
    }

    public static function syncByCheckpoint($checkpoint = null, $limit = 100)
    {
        $sinceRevision = (int) ($checkpoint['revision'] ?? 0);

        $items = self::sync($sinceRevision, $limit);
        $last = end($items) ?: null;

        return [
            'documents' => $items,
            'checkpoint' => [
                'revision' => $last ? (int) $last['revision'] : $sinceRevision,
            ],
        ];
    }

    public static function pushChanges($changeRows)
    {
        $db = Flight::get('db');
        $conflicts = [];

        foreach ($changeRows as $row) {
            $newState = $row['newDocumentState'] ?? [];
            $assumedState = $row['assumedMasterState'] ?? null;
            $clientId = (string) ($newState['id'] ?? '');

            if ($clientId === '') {
                continue;
            }

            try {
                $db->pdo->beginTransaction();

                $currentRaw = self::findRawByClientId($clientId);
                $current = self::format($currentRaw);
                $assumedRevision = $assumedState ? (int) ($assumedState['revision'] ?? 0) : null;

                if ($current && $assumedRevision !== null && (int) $current['revision'] !== $assumedRevision) {
                    $clientUpdatedAt = strtotime($newState['updated_at'] ?? '') ?: 0;
                    $serverUpdatedAt = strtotime($current['updated_at'] ?? '') ?: 0;

                    if ($clientUpdatedAt <= $serverUpdatedAt) {
                        self::logConflict($clientId, $newState, $current, 'server');
                        $conflicts[] = $current;
                        $db->pdo->commit();
                        continue;
                    }

                    self::logConflict($clientId, $newState, $current, 'client_lww');
                }

                $revision = RevisionService::next();
                $deletedAt = !empty($newState['deleted']) || !empty($newState['deleted_at'])
                    ? ($newState['deleted_at'] ?: date('Y-m-d H:i:s'))
                    : null;
                $payload = [
                    'nama' => $newState['nama'] ?? '',
                    'harga' => (float) ($newState['harga'] ?? 0),
                    'revision' => $revision,
                    'deleted_at' => $deletedAt,
                ];

                if (SchemaService::hasColumn('barang', 'version')) {
                    $payload['version'] = $current ? ((int) $current['version'] + 1) : 1;
                }

                if (SchemaService::hasColumn('barang', 'stok')) {
                    $serverStok = $current ? (int) $current['stok'] : 0;
                    $clientStok = (int) ($newState['stok'] ?? $serverStok);
                    $assumedStok = $assumedState ? (int) ($assumedState['stok'] ?? $serverStok) : $serverStok;
                    $deltaStok = $clientStok - $assumedStok;
                    $nextStok = $serverStok + $deltaStok;

                    if ($nextStok < 0) {
                        self::logConflict($clientId, $newState, $current, 'stock_rejected');
                        $conflicts[] = $current;
                        $db->pdo->commit();
                        continue;
                    }

                    $payload['stok'] = $nextStok;
                }

                if (SchemaService::hasColumn('barang', 'updated_at')) {
                    $payload['updated_at'] = date('Y-m-d H:i:s');
                }

                if ($current) {
                    $where = SchemaService::hasColumn('barang', 'client_id')
                        ? ['client_id' => $clientId]
                        : ['id' => (int) $clientId];
                    $db->update('barang', $payload, $where);
                } else {
                    if (SchemaService::hasColumn('barang', 'client_id')) {
                        $payload['client_id'] = $clientId;
                    }
                    $db->insert('barang', $payload);
                }

                $db->pdo->commit();
            } catch (Throwable $e) {
                if ($db->pdo->inTransaction()) {
                    $db->pdo->rollBack();
                }
                throw $e;
            }
        }

        return $conflicts;
    }

    // CREATE
    public static function create(
        $nama,
        $harga,
    ) {
        $db = Flight::get('db');

        $revision
            = RevisionService::next();

        $payload = [
            'nama' => $nama,
            'harga' => $harga,
            'revision' => $revision,
        ];

        if (SchemaService::hasColumn('barang', 'client_id')) {
            $payload['client_id'] = (string) $revision;
        }

        $db->insert('barang', $payload);

        $id = $db->id();

        return self::find($id);
    }

    // UPDATE
    public static function update(
        $id,
        $nama,
        $harga,
    ) {
        $db = Flight::get('db');

        $exists = $db->get(
            'barang',
            'id',
            [
                'id' => $id,

                'deleted_at' => null,
            ],
        );

        if (!$exists) {
            return false;
        }

        $revision
            = RevisionService::next();

        $db->update('barang', [
            'nama' => $nama,
            'harga' => $harga,
            'revision' => $revision,
        ], [
            'id' => $id,
        ]);

        return self::find($id);
    }

    // DELETE
    public static function delete($id)
    {
        $db = Flight::get('db');

        $exists = $db->get(
            'barang',
            'id',
            [
                'id' => $id,

                'deleted_at' => null,
            ],
        );

        if (!$exists) {
            return false;
        }

        $revision
            = RevisionService::next();

        $deletedAt
            = date('Y-m-d H:i:s');

        $db->update('barang', [
            'deleted_at' => $deletedAt,
            'revision' => $revision,
        ], [
            'id' => $id,
        ]);

        return [
            'id' => $id,

            'deleted_at'
                => $deletedAt,

            'revision'
                => $revision,
        ];
    }
}
