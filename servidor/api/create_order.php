<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once "../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data["user_id"];
$total = $data["total"];
$items = $data["items"];

$conn->begin_transaction();

try {

    $sql = "INSERT INTO orders(user_id,total) VALUES(?,?)";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("id",$user_id,$total);
    $stmt->execute();

    $order_id = $conn->insert_id;

    foreach($items as $item){

        $sql = "INSERT INTO order_items
                (order_id,product_id,quantity,price)
                VALUES(?,?,?,?)";

        $stmt = $conn->prepare($sql);

        $stmt->bind_param(
            "iiid",
            $order_id,
            $item["product_id"],
            $item["quantity"],
            $item["price"]
        );

        $stmt->execute();
    }

    $conn->commit();

    echo json_encode([
        "success"=>true,
        "message"=>"Pedido creado"
    ]);

}catch(Exception $e){

    $conn->rollback();

    echo json_encode([
        "success"=>false,
        "message"=>$e->getMessage()
    ]);
}