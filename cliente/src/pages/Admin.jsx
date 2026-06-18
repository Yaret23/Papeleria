import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/products";

function Admin() {
  const { user, loadingAuth } = useContext(AuthContext);

  const emptyForm = {
    id: null,
    name: "",
    description: "",
    price: "",
    stock: "",
    image: "",
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (user && user.role === "admin") {
      loadProducts();
    }
  }, [user]);

  if (loadingAuth) return <p>Cargando...</p>;

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  const loadProducts = async () => {
    const data = await getProducts();
    if (data.success) setProducts(data.products);
  };

  const openCreateForm = () => {
    setForm(emptyForm);
    setEditing(false);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setForm(product);
    setEditing(true);
    setShowForm(true);
  };

  const closeForm = () => {
    setForm(emptyForm);
    setEditing(false);
    setShowForm(false);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveProduct = async (e) => {
    e.preventDefault();

    const result = editing
      ? await updateProduct(form)
      : await createProduct(form);

    if (result.success) {
      toast.success(result.message);
      closeForm();
      loadProducts();
    } else {
      toast.error(result.message);
    }
  };

  const removeProduct = async (id) => {
    const confirmDelete = window.confirm("¿Eliminar producto?");
    if (!confirmDelete) return;

    const result = await deleteProduct(id);

    if (result.success) {
      toast.success(result.message);
      loadProducts();
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Panel Administrador</h1>

        <button
          onClick={openCreateForm}
          className="flex items-center gap-2 px-4 py-2 rounded font-medium"
        >
          <Plus size={18} />
          Crear producto
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={saveProduct}
          className="bg-white rounded-lg shadow p-6 mb-6"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">
              {editing ? "Actualizar producto" : "Crear producto"}
            </h2>

            <button type="button" onClick={closeForm}>
              <X size={20} />
            </button>
          </div>

          <input
            name="name"
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded p-2 mb-3"
          />

          <input
            name="description"
            placeholder="Descripción"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded p-2 mb-3"
          />

          <input
            name="price"
            placeholder="Precio"
            value={form.price}
            onChange={handleChange}
            className="w-full border rounded p-2 mb-3"
          />

          <input
            name="stock"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            className="w-full border rounded p-2 mb-3"
          />

          <input
            name="image"
            placeholder="URL imagen"
            value={form.image}
            onChange={handleChange}
            className="w-full border rounded p-2 mb-3"
          />

          <button type="submit" className="px-4 py-2 rounded font-medium">
            {editing ? "Actualizar" : "Crear"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded mb-3"
            />

            <h2 className="font-bold text-lg">{product.name}</h2>

            <p className="text-sm text-gray-600 mt-1">
              {product.description}
            </p>

            <p className="font-bold mt-2">${product.price}</p>

            <p className="text-sm">Stock: {product.stock}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => openEditForm(product)}
                className="flex items-center gap-1 px-3 py-1 rounded"
              >
                <Pencil size={16} />
                Editar
              </button>

              <button
                onClick={() => removeProduct(product.id)}
                className="flex items-center gap-1 px-3 py-1 rounded"
              >
                <Trash2 size={16} />
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;