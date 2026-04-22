<?php
// Header wajib untuk API (CORS & JSON)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once 'koneksi.php';

// Menangkap data JSON dari body request
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->username) && !empty($data->password)) {
    
    try {
        // Cari user berdasarkan username
        $query = "SELECT id, id_pengguna, username, password FROM users WHERE username = :username LIMIT 1";
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':username', $data->username);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $hashed_password = $row['password'];

            // Verifikasi kecocokan password yang dikirim dengan hash di database
            if (password_verify($data->password, $hashed_password)) {
                
                // (Opsional) Buat token sederhana untuk frontend
                $token = bin2hex(random_bytes(16));

                http_response_code(200); // OK
                echo json_encode([
                    "message" => "Login berhasil!",
                    "token" => $token,
                    "user" => [
                        "id_pengguna" => $row['id_pengguna'],
                        "username" => $row['username']
                    ]
                ]);
            } else {
                http_response_code(401); // Unauthorized
                echo json_encode(["message" => "Password yang Anda masukkan salah!"]);
            }
        } else {
            http_response_code(404); // Not Found
            echo json_encode(["message" => "Username tidak ditemukan!"]);
        }

    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["message" => "Terjadi kesalahan server: " . $e->getMessage()]);
    }

} else {
    http_response_code(400); // Bad Request
    echo json_encode(["message" => "Username dan Password wajib diisi!"]);
}
?>