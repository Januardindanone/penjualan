<?php

class RequestValidator
{
    public static function requiredString($value, $field)
    {
        $value = trim((string) $value);

        if ($value === '') {
            throw new InvalidArgumentException("{$field} wajib diisi");
        }

        return $value;
    }

    public static function positiveNumber($value, $field)
    {
        if (!is_numeric($value) || (float) $value <= 0) {
            throw new InvalidArgumentException("{$field} harus lebih dari 0");
        }

        return (float) $value;
    }

    public static function nonNegativeNumber($value, $field)
    {
        if (!is_numeric($value) || (float) $value < 0) {
            throw new InvalidArgumentException("{$field} tidak valid");
        }

        return (float) $value;
    }

    public static function positiveInt($value, $field)
    {
        if (filter_var($value, FILTER_VALIDATE_INT) === false || (int) $value <= 0) {
            throw new InvalidArgumentException("{$field} tidak valid");
        }

        return (int) $value;
    }
}
