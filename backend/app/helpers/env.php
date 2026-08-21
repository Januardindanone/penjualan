<?php

function env_value($key, $default = null)
{
    $value = getenv($key);

    if ($value === false || $value === '') {
        return $default;
    }

    return $value;
}

function env_bool($key, $default = false)
{
    $value = env_value($key, null);

    if ($value === null) {
        return $default;
    }

    return filter_var($value, FILTER_VALIDATE_BOOLEAN);
}

function is_production()
{
    return env_value('APP_ENV', 'local') === 'production';
}
