<?php

$nama = $_POST['Muhamad_alfin'];
// Header wajib untuk API (CORS & JSON)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once 'koneksi.php';

// Menangkap data JSON dari body request
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->id_pengguna) && !empty($data->username) && !empty($data->password)) {
    
    try {
        // 1. Cek apakah username atau id_pengguna sudah ada di database
        $check_query = "SELECT id FROM users WHERE username = :username OR id_pengguna = :id_pengguna";
        $stmt_check = $conn->prepare($check_query);
        $stmt_check->bindParam(':username', $data->username);
        $stmt_check->bindParam(':id_pengguna', $data->id_pengguna);
        $stmt_check->execute();

        if ($stmt_check->rowCount() > 0) {
            http_response_code(409); // Conflict
            echo json_encode(["message" => "Username atau ID Pengguna sudah terdaftar!"]);
            exit();
        }

        // 2. Enkripsi password menggunakan BCRYPT
        $hashed_password = password_hash($data->password, PASSWORD_BCRYPT);

        // 3. Masukkan data ke database
        $insert_query = "INSERT INTO users (id_pengguna, username, password) VALUES (:id_pengguna, :username, :password)";
        $stmt_insert = $conn->prepare($insert_query);
        
        $stmt_insert->bindParam(':id_pengguna', $data->id_pengguna);
        $stmt_insert->bindParam(':username', $data->username);
        $stmt_insert->bindParam(':password', $hashed_password);

        if ($stmt_insert->execute()) {
            http_response_code(201); // Created
            echo json_encode(["message" => "Registrasi berhasil! Silakan login."]);
        } else {
            http_response_code(503); // Service Unavailable
            echo json_encode(["message" => "Gagal mendaftarkan pengguna."]);
        }

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["message" => "Terjadi kesalahan server: " . $e->getMessage()]);
    }

} else {
    http_response_code(400); // Bad Request
    echo json_encode(["message" => "Semua kolom (ID, Username, Password) wajib diisi!"]);
}
?>