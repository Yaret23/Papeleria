<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once "../config/database.php";

$user_id = $_GET["user_id"];

$sql = "
SELECT *
FROM orders
WHERE user_id = ?
ORDER BY id DESC
";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i",$user_id);
$stmt->execute();

$result = $stmt->get_result();

$orders = [];

while($row = $result->fetch_assoc()){
    $orders[] = $row;
}

echo json_encode([
    "success"=>true,
    "orders"=>$orders
]);