<?php 
// Include database connection
include_once("config.php");

// Jika tombol update ditekan
if (isset($_POST['update'])) {
    $id     = mysqli_real_escape_string($conn, $_POST['id']);
    $name   = mysqli_real_escape_string($conn, $_POST['name']);
    $email  = mysqli_real_escape_string($conn, $_POST['email']);
    $mobile = mysqli_real_escape_string($conn, $_POST['mobile']);

    // Update data user
    $result = mysqli_query($conn, "UPDATE users SET name='$name', email='$email', mobile='$mobile' WHERE id='$id'");

    // Redirect ke index setelah update berhasil
    header("Location: index.php");
    exit();
}

// Ambil id dari URL
if(isset($_GET['id'])){
    $id = $_GET['id'];

    // Menampilkan data user berdasarkan id
    $result = mysqli_query($conn, "SELECT * FROM users WHERE id='$id'");

    if ($result && mysqli_num_rows($result) > 0) {
        $user_data = mysqli_fetch_assoc($result);
        $name = $user_data['name'];
        $email = $user_data['email'];
        $mobile = $user_data['mobile'];
    } else {
        echo "Data tidak ditemukan!";
        exit();
    }
} else {
    echo "ID tidak ditemukan!";
    exit();
}
?>
<html>
<head>
<title>Edit User Data</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<a href="index.php">Home</a>
<br/><br/>

<form name="update_user" method="post" action="edit.php">
<table border="0">
<tr>
    <td>Name</td>
    <td><input type="text" name="name" value="<?php echo $name; ?>"></td>
</tr>
<tr>
    <td>Email</td>
    <td><input type="email" name="email" value="<?php echo $email; ?>"></td>
</tr>
<tr>
    <td>Mobile</td>
    <td><input type="number" name="mobile" value="<?php echo $mobile; ?>"></td>
</tr>
<tr>
    <td><input type="hidden" name="id" value="<?php echo $id; ?>"></td>
    <td><input type="submit" name="update" value="Update"></td>
</tr>
</table>
</form>
<script src="script.js"></script>
</body>
</html>
