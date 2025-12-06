<?php 
// Include database connection file
include("config.php");

// Cek apakah ID tersedia dari URL
if(isset($_GET['id'])) {
    // Amankan data ID
    $id = mysqli_real_escape_string($conn, $_GET['id']);

    // Hapus data user berdasarkan ID
    $result = mysqli_query($conn, "DELETE FROM users WHERE id='$id'");

    // Redirect ke halaman index
    header("Location: index.php");
    exit();
} else {
    echo "ID tidak ditemukan!";
    exit();
}
?>

