"use client";

import { useEffect, useState } from "react";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/services/product.service";
import { useToast } from "@/context/ToastContext";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
};

export default function ProductAdminPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
  });

  const [editId, setEditId] = useState<number | null>(null);

  const { showToast } = useToast();

  async function loadProducts() {
    const res = await getProducts();

    setProducts(res.data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function change(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submit() {
    try {
      const payload = {
        name: form.name,
        price: Number(form.price),
        stock: Number(form.stock),
        description: form.description,
      };

      if (editId !== null) {
        await updateProduct(editId, payload);
        showToast("Product updated successfully", "success");
      } else {
        await createProduct(payload);
        showToast("Product created successfully", "success");
      }

      setForm({
        name: "",
        price: "",
        stock: "",
        description: "",
      });

      setEditId(null);

      loadProducts();
    } catch (error) {
      showToast("Something went wrong", "error");
    }
  }

  function edit(product: Product) {
    console.log("editing", product);

    setEditId(product.id);

    setForm({
      name: product.name,

      price: String(product.price),

      stock: String(product.stock),

      description: product.description,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function remove(id: number) {
    const ok = confirm("Delete product?");

    if (!ok) return;

    try {
      await deleteProduct(id);
      showToast("Product deleted successfully", "success");
      loadProducts();
    } catch (error) {
      showToast("Failed to delete product", "error");
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Product Management</h1>

      <div
        className="
bg-white
shadow
rounded-xl
p-5
mb-8
"
      >
        <h2 className="font-bold mb-4">
          {editId ? "Edit Product" : "Add Product"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={change}
            placeholder="Product name"
            className="
border
p-3
rounded-lg
"
          />

          <input
            name="price"
            value={form.price}
            onChange={change}
            placeholder="Price"
            className="
border
p-3
rounded-lg
"
          />

          <input
            name="stock"
            value={form.stock}
            onChange={change}
            placeholder="Stock"
            className="
border
p-3
rounded-lg
"
          />

          <input
            name="description"
            value={form.description}
            onChange={change}
            placeholder="Description"
            className="
border
p-3
rounded-lg
"
          />
        </div>

        <button
          onClick={submit}
          className="
mt-5
bg-blue-600
text-white
px-6
py-3
rounded-lg
hover:bg-blue-700
"
        >
          {editId ? "Update" : "Create"}
        </button>
      </div>

      <div
        className="
bg-white
shadow
rounded-xl
overflow-hidden
"
      >
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>

              <th className="p-3">Price</th>

              <th className="p-3">Stock</th>

              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-3">{product.name}</td>

                <td className="p-3 text-center">₹ {product.price}</td>

                <td className="p-3 text-center">{product.stock}</td>

                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => edit(product)}
                    className="
bg-yellow-500
text-white
px-3
py-1
rounded
"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => remove(product.id)}
                    className="
bg-red-600
text-white
px-3
py-1
rounded
"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
