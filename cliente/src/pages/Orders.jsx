import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getOrders } from "../services/orders";
import { Navigate } from "react-router-dom";

function Orders() {
  const { user, loadingAuth } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) {
      loadOrders();
    }
  }, [user]);

  const loadOrders = async () => {
    const data = await getOrders(user.id);

    if (data.success) {
      setOrders(data.orders);
    }
  };

  if (loadingAuth) {
    return <p>Cargando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h1>Mis pedidos</h1>

      {orders.length === 0 && (
        <p>No tienes pedidos todavía</p>
      )}

      {orders.map((order) => (
        <div key={order.id}>
          <h3>Pedido #{order.id}</h3>
          <p>Total: ${order.total}</p>
          <p>Estado: {order.status}</p>
          <p>Fecha: {order.created_at}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Orders;