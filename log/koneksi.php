<?php
$host = "localhost";
$db_name = "db_auth";
$username = "root"; // Default XAMPP/Laragon
$password = "";     // Kosongkan jika default XAMPP

try {
    $conn = new PDO("mysql:host={$host};dbname={$db_name}", $username, $password);
    // Set error mode ke exception agar mudah dilacak
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $exception) {
    echo "Koneksi database gagal: " . $exception->getMessage();
    exit();
}
?>