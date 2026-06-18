<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once "../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"] ?? "";
$description = $data["description"] ?? "";
$price = $data["price"] ?? 0;
$stock = $data["stock"] ?? 0;
$image = $data["image"] ?? "";

if ($name == "" || $price <= 0) {
    echo json_encode(["success" => false, "message" => "Nombre y precio son obligatorios"]);
    exit;
}

$sql = "INSERT INTO products (name, description, price, stock, image) VALUES (?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssdis", $name, $description, $price, $stock, $image);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Producto creado"]);
} else {
    echo json_encode(["success" => false, "message" => "Error al crear producto"]);
}