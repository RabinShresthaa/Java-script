<?php

$name=$_POST["name"];
$lastname=$_POST["lastname"];

$server="localhsot";
$user="root";
$pass="";
$name="nothing";

$conn=mysqli_connect($server,$user,$pass,$name);

if($conn){
    echo"connected success";
}

$sql="insert into nothingf(name, lastname) values('$name','$lastname')";

mysqli_query($conn,$sql);
mysqli_close($conn);






?>