import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCartClick = () => {
    if (!user) {
      toast.error("Inicia sesión para acceder al carrito ");
      return;
    }

    navigate("/cart");
  };

  return (
    <nav className="bg-white shadow px-8 py-4 flex items-center">
      <Link to="/" className="text-xl font-bold hover:opacity-80">
        Papelería Ara
      </Link>

      <div className="ml-auto flex items-center gap-10">
        <button
          onClick={handleCartClick}
          className="relative flex items-center hover:opacity-80"
        >
          <ShoppingCart size={24} />

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>

        {user ? (
          <>
            <span>Hola, {user.name}</span>

            <Link to="/orders" className="hover:underline">
              Mis pedidos
            </Link>

            {user.role === "admin" && (
              <Link to="/admin" className="hover:underline">
                Panel Admin
              </Link>
            )}

            <button onClick={logout} className="hover:underline">
              Salir
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">
              Login
            </Link>

            <Link to="/register" className="hover:underline">
              Registro
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;