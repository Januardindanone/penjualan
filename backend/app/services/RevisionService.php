<?php

class RevisionService
{
    public static function next()
    {
        $db = Flight::get('db');

        $db->insert('revisions', []);

        return $db->id();
    }
}
