import { useContext } from "react";
import toast from "react-hot-toast";
import { ShoppingCart, PackageCheck, PackageX } from "lucide-react";

import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const stock = Number(product.stock);

  const handleAdd = () => {
    if (!user) {
      toast.error("Inicia sesión para usar el carrito");
      return;
    }

    if (stock <= 0) {
      toast.error("Producto sin stock");
      return;
    }

    addToCart(product);
    toast.success(`${product.name} agregado`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-5 flex flex-col flex-1">
        <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>

        <p className="text-sm text-gray-600 mt-2 flex-1">
          {product.description}
        </p>

        <div className="mt-3 flex items-center gap-2 text-sm">
          {stock > 0 ? <PackageCheck size={18} /> : <PackageX size={18} />}
          <span>{stock > 0 ? `Stock: ${stock}` : "Sin stock"}</span>
        </div>

        <strong className="block text-2xl font-bold mt-3 text-green-700">
          ${product.price}
        </strong>

        <button
          onClick={handleAdd}
          className="w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 bg-green-700 text-[#F5F0E6] hover:bg-green-800 transition"
        >
          <ShoppingCart size={18} />
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;