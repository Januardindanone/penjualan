<?php

use Medoo\Medoo;

Flight::set('db', new Medoo([
    'type' => 'mysql',
    'host' => 'localhost',
    'database' => 'pencatatan_penjualan',
    'username' => 'danone',
    'password' => 'd',
    'charset' => 'utf8mb4',
]));
