<?php

$host = 'sql301.infinityfree.com';
$username = 'if0_42210391';
$password = '4o0QcFxhdAbrgp';
$database = 'if0_42210391_papeleria_db';

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die(json_encode([
        'success' => false,
        'message' => 'Error de conexión: ' . $conn->connect_error
    ]));
}