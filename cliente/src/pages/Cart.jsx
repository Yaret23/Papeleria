import { useContext } from "react";
import toast from "react-hot-toast";
import { Navigate, Link } from "react-router-dom";
import { PayPalButtons } from "@paypal/react-paypal-js";
import { ShoppingBag, Trash2, CreditCard, ArrowLeft } from "lucide-react";

import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { createOrder } from "../services/orders";

function Cart() {
  const { cart, clearCart, removeFromCart } = useContext(CartContext);
  const { user, loadingAuth } = useContext(AuthContext);

  if (loadingAuth) return <p>Cargando...</p>;
  if (!user) return <Navigate to="/login" />;

  const total = cart.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );

  const guardarPedido = async () => {
    const result = await createOrder({
      user_id: user.id,
      total,
      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
    });

    if (result.success) {
      toast.success("Pago realizado y pedido guardado");
      clearCart();
    } else {
      toast.error(result.message);
    }
  };

  const handleClearCart = () => {
    clearCart();
    toast.success("Carrito vaciado");
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    toast.success("Producto eliminado");
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-[#F5F0E6] rounded-2xl p-8 mb-8 flex items-center gap-4">
        <div className="bg-green-700 p-4 rounded-full">
          <ShoppingBag size={36} color="#F5F0E6" />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-green-700">Mi carrito</h1>
          <p className="text-gray-600">
            Revisa tus productos antes de finalizar tu compra.
          </p>
        </div>
      </div>

      {cart.length === 0 && (
        <div className="bg-white rounded-2xl shadow p-10 text-center">
          <ShoppingBag size={50} className="mx-auto text-green-700 mb-4" />

          <p className="text-xl font-semibold text-gray-700">
            El carrito está vacío
          </p>

          <p className="text-gray-500 mt-2 mb-6">
            Agrega productos desde el catálogo.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-green-700 text-[#F5F0E6] px-5 py-3 rounded-xl font-semibold hover:bg-green-800 transition"
          >
            <ArrowLeft size={18} />
            Volver al catálogo
          </Link>
        </div>
      )}

      {cart.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow p-4 mb-4 flex gap-4 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl"
                />

                <div className="flex-1">
                  <h2 className="font-bold text-lg text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    Cantidad: {item.quantity}
                  </p>

                  <p className="font-bold text-green-700 mt-1">
                    ${Number(item.price).toFixed(2)} c/u
                  </p>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="flex items-center gap-1 text-red-600 hover:underline"
                >
                  <Trash2 size={18} />
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow p-6 h-fit">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard size={24} className="text-green-700" />
              <h2 className="text-2xl font-bold">Resumen</h2>
            </div>

            <div className="flex justify-between text-gray-600 mb-2">
              <span>Productos</span>
              <span>{cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
            </div>

            <div className="flex justify-between font-bold text-xl mb-6">
              <span>Total</span>
              <span className="text-green-700">${total.toFixed(2)}</span>
            </div>

            <PayPalButtons
              style={{
                layout: "vertical",
                color: "gold",
                shape: "rect",
                label: "paypal",
              }}
              createOrder={(data, actions) => {
                return actions.order.create({
                  purchase_units: [
                    {
                      amount: {
                        value: total.toFixed(2),
                        currency_code: "MXN",
                      },
                      description: "Compra en Papelería Online",
                    },
                  ],
                });
              }}
              onApprove={async (data, actions) => {
                await actions.order.capture();
                await guardarPedido();
              }}
              onError={() => {
                toast.error("Error al procesar el pago");
              }}
              onCancel={() => {
                toast.error("Pago cancelado");
              }}
            />

            <button
              onClick={handleClearCart}
              className="w-full mt-4 py-3 rounded-xl border border-red-500 text-red-600 font-semibold hover:bg-red-50 transition"
            >
              Vaciar carrito
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;