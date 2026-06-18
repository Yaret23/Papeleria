import { useEffect, useState } from "react";
import { Search, Package } from "lucide-react";

import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/products";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();

    if (data.success) {
      setProducts(data.products);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="bg-[#F5F0E6] rounded-2xl p-8 mb-8">
        <h1 className="text-4xl font-bold text-green-700 mb-2">
          Papelería Ara
        </h1>

        <p className="text-gray-600 mb-4">
          Encuentra útiles escolares, oficina y mucho más.
        </p>

        <div className="flex items-center gap-2 text-green-700 font-medium">
          <Package size={20} />
          {products.length} productos disponibles
        </div>
      </div>

      <div className="relative mb-8">
        <Search
          size={20}
          className="absolute left-4 top-3.5 text-green-700"
        />

        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-xl pl-12 p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            No se encontraron productos
          </h2>

          <p className="text-gray-500 mt-2">
            Intenta con otra búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;