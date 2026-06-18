const API = import.meta.env.VITE_API_URL;

export async function getProducts() {
  const response = await fetch(`${API}/products.php`);
  return await response.json();
}
export async function createProduct(product) {

  const response = await fetch(
    `${API}/create_product.php`,
    {
      method: "POST",
      headers: {
        "Content-Type":"application/json"
      },
      body: JSON.stringify(product)
    }
  );

  return await response.json();
}

export async function updateProduct(product) {
  const response = await fetch(
    `${API}/update_product.php`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    }
  );

  return await response.json();
}

export async function deleteProduct(id) {
  const response = await fetch(`${API}/delete_product.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: Number(id),
    }),
  });

  return await response.json();
}