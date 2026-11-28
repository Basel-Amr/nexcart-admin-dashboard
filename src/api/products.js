import { api } from "./axios";

export async function getProducts(params = {}) {
  const { data } = await api.get("/products", { params });
  return data;
}

export async function searchProducts(params = {}) {
  const { data } = await api.get("/products/search", { params });
  return data;
}

export async function getProductById(id) {
  const { data } = await api.get(`/products/${encodeURIComponent(id)}`);
  return data;
}

export async function createProduct(product) {
  if (!(product instanceof FormData)) {
    throw new TypeError("Product creation requires FormData.");
  }

  const { data } = await api.post("/products", product);
  return data;
}

export async function updateProduct(id, changes) {
  if (!(changes instanceof FormData)) {
    throw new TypeError("Product updates require FormData.");
  }

  const { data } = await api.patch(
    `/products/update/${encodeURIComponent(id)}`,
    changes,
  );

  return data;
}

export async function deleteProduct(id) {
  const { data } = await api.delete(`/products/${encodeURIComponent(id)}`);
  return data;
}
