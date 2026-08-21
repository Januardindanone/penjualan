<?php

class SchemaService
{
    private static array $columns = [];
    private static array $tables = [];

    public static function hasTable($table)
    {
        if (!array_key_exists($table, self::$tables)) {
            $db = Flight::get('db');
            $stmt = $db->pdo->prepare('SHOW TABLES LIKE ?');
            $stmt->execute([$table]);
            self::$tables[$table] = (bool) $stmt->fetch();
        }

        return self::$tables[$table];
    }

    public static function hasColumn($table, $column)
    {
        $key = "{$table}.{$column}";

        if (!array_key_exists($key, self::$columns)) {
            $db = Flight::get('db');
            $stmt = $db->pdo->prepare("SHOW COLUMNS FROM `$table` LIKE ?");
            $stmt->execute([$column]);
            self::$columns[$key] = (bool) $stmt->fetch();
        }

        return self::$columns[$key];
    }
}
