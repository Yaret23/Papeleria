import { useState, useContext } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { UserCircle2, Mail, Lock } from "lucide-react";

import { login } from "../services/auth";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const result = await login(email, password);

    if (result.success) {
      loginUser(result.user);
      toast.success("Bienvenido " + result.user.name);
      navigate("/");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-[80vh] bg-[#F5F0E6] flex items-center justify-center px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
      >
        <div className="flex justify-center mb-4">
          <div className="bg-green-700 p-4 rounded-full">
            <UserCircle2 size={55} color="#F5F0E6" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
          Iniciar Sesión
        </h1>

        <div className="relative mb-4">
          <Mail
            size={18}
            className="absolute left-3 top-3.5 text-green-700"
          />

          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg pl-10 p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div className="relative mb-6">
          <Lock
            size={18}
            className="absolute left-3 top-3.5 text-green-700"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg pl-10 p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-700 text-[#F5F0E6] py-3 rounded-lg font-semibold hover:bg-green-800 transition duration-200"
        >
          Ingresar
        </button>

        <p className="text-center text-sm text-gray-500 mt-5">
          Bienvenido a Papelería Ara
        </p>
      </form>
    </div>
  );
}

export default Login;