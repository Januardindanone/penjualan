<?php

use MessagePack\MessagePack;

function mp_input()
{
    $raw = file_get_contents("php://input");

    if (!$raw) {
        return [];
    }

    return MessagePack::unpack($raw);
}

function mp_response($data, int $status = 200)
{
    http_response_code($status);

    header("Content-Type: application/msgpack");

    echo MessagePack::pack($data);

    exit;
}
