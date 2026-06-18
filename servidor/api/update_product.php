<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: PUT, POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

require_once "../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? 0;
$name = $data["name"] ?? "";
$description = $data["description"] ?? "";
$price = $data["price"] ?? 0;
$stock = $data["stock"] ?? 0;
$image = $data["image"] ?? "";

$sql = "UPDATE products SET name=?, description=?, price=?, stock=?, image=? WHERE id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssdisi", $name, $description, $price, $stock, $image, $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Producto actualizado"]);
} else {
    echo json_encode(["success" => false, "message" => "Error al actualizar"]);
}