<?php

class DashboardController
{
    public static function index()
    {
        $filter = Flight::request()->query['filter'] ?? 'keseluruhan';

        $data = Dashboard::getDashboard($filter);

        Flight::json([
            'status' => 'success',
            'data' => $data,
        ]);
    }
}
