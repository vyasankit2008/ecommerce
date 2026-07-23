import api from "./api";

export function getProducts() {
  return api.get("/products");
}

export function createProduct(data: any) {
  console.log("data", data);

  return api.post("/products", data);
}

export function updateProduct(id: number, data: any) {
  return api.patch(`/products/${id}`, data);
}

export function deleteProduct(id: number) {
  return api.delete(`/products/${id}`);
}
