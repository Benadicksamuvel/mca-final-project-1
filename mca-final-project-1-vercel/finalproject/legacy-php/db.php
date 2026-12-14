<?php
$host = "localhost";
$dbname = "bookinv";
$username = "root";
$password = getenv("DB_PASSWORD") ?: ""; // Configure locally; never commit credentials

$conn = new mysqli($host, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>