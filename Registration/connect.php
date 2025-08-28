<?php

$firstname=$_POST["firstname"];
$lastname=$_POST["lastname"];
$age=$_POST["age"];
$address=$_POST["address"];
$email=$_POST["email"];
$gender=$_POST["gender"];
$photo=$_POST["photo"];


$server="localhost";
$user="root";
$name="registration";
$password="";

$conn=mysqli_connect($server,$user,$name,$password);

if($conn){
    echo "connection success";
}
else{
    echo "conn failed";
}

$sql="insert into registrationdb (firstname,lastname,age,email,address,gender,photo)
values ('$firstname','$lastname','$age','$email','$address','$gender','$photo')";

if(mysqli_query($conn,$sql)){
 echo "connected to registrationdb";
}
else{
    echo "not connected connected to registrationdb";
}











?>