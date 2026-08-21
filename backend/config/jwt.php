<?php

return [
    'secret' => env_value(
        'JWT_SECRET',
        'RAHASIA_SUPER_PANJANG_DIGANTI_YANG_LEBIH_AMAN_1234567890',
    ),
    'issuer' => env_value('JWT_ISSUER', 'penjualan-app'),
    'expire' => (int) env_value('JWT_EXPIRE', 3600),
    'refresh_expire' => (int) env_value('JWT_REFRESH_EXPIRE', 604800),
];
