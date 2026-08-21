<?php

require __DIR__ . '/../app/helpers/env.php';
require __DIR__ . '/../app/services/RequestValidator.php';

function assertSameValue($expected, $actual, $message)
{
    if ($expected !== $actual) {
        throw new Exception($message);
    }
}

assertSameValue('ABC', RequestValidator::requiredString(' ABC ', 'nama'), 'requiredString trims values');
assertSameValue(10.0, RequestValidator::positiveNumber('10', 'harga'), 'positiveNumber parses numeric strings');
assertSameValue(0.0, RequestValidator::nonNegativeNumber('0', 'jumlah_bayar'), 'nonNegativeNumber accepts zero');
assertSameValue(3, RequestValidator::positiveInt('3', 'id'), 'positiveInt parses integers');

foreach ([
    fn() => RequestValidator::requiredString('', 'nama'),
    fn() => RequestValidator::positiveNumber(0, 'harga'),
    fn() => RequestValidator::nonNegativeNumber(-1, 'jumlah_bayar'),
    fn() => RequestValidator::positiveInt('abc', 'id'),
] as $case) {
    try {
        $case();
        throw new Exception('Validator should reject invalid input');
    } catch (InvalidArgumentException $e) {
        // expected
    }
}

echo "critical backend validation tests passed\n";
