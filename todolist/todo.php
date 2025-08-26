<!--to insert the content>

<?php
if(isset($_POST["content"])){
$content=$_POST["content"];

$server="localhost";
$user="root";
$pass="";
$name="todolist";

$conn=mysqli_connect("$server","$user","$pass","$name");

if($conn){
    echo "connected";
}
else{
    echo "not connected";
}
$sql="INSERT INTO todo(content) VALUES('$content')";

mysqli_query($conn,$sql);
}
echo "connected success";
    
    
$sql = "SELECT * FROM todo ORDER BY content DESC";
    $result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {
    echo "<ul>";
    while ($row = mysqli_fetch_assoc($result)) {
        echo "<li>" . htmlspecialchars($row['content']) . "</li>";
    }
    echo "</ul>";
} else {
    echo "No tasks found.";
}
mysqli_close($conn);


?>