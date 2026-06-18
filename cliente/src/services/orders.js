

const API = import.meta.env.VITE_API_URL;

export async function createOrder(orderData) {
  const response = await fetch(`${API}/create_order.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderData),
  });

  return await response.json();
}

export async function getOrders(userId) {
  const response = await fetch(`${API}/my_orders.php?user_id=${userId}`);
  return await response.json();
}