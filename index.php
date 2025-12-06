<?php 
     include ("config.php"); 

    $result = mysqli_query($conn, "SELECT * FROM users"); 
?> 
<html> 
<head> 
    <title>Homepage</title> 
    <link rel="stylesheet" href="style.css">
</head> 
<body> 
    <a href="add.php">Add New User</a><br/><br/> 
    <table width='80%' border=1> 
        <tr> 
            <th>NO</th>
            <th>Name</th> 
            <th>Mobile</th> 
            <th>Email</th> 
            <th>Aksi</th> 
         </tr> 

<?php
$no = 1;
foreach($result as $data) : ?>

<tr>
    <td><?= $no++; ?></td>
    <td><?=  $data["name"] ?></td>
    <td><?=  $data["mobile"] ?></td>
    <td><?=  $data["email"] ?></td>
    <td>
        <a href="edit.php?id=<?=  $data['id']; ?>">Edit</a>
       <a href="delete.php?id=<?php echo $data['id']; ?>">Delete</a>

    </td>
</tr>
<?php endforeach?>


    </table>
    <script src="script.js"></script> 
</body> 

</html>
