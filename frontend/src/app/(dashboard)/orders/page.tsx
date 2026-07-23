"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteOrder, getOrders } from "@/services/order.service";
import { getProducts } from "@/services/product.service";
import CreateOrderDialog from "@/components/orders/CreateOrderDialog";

import { Order } from "@/types/order";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export default function Orders() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const pageSize = 3;

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts();
      setProducts(res.data);
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      console.error("Failed to load orders", error);
    }
  };

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [products, page]);

  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));

  const handleBuy = (product: Product) => {
    setSelectedProduct(product);
    setOpenDialog(true);
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmed) return;

    try {
      await deleteOrder(id);
      loadOrders();
    } catch (error) {
      console.error(error);
      alert("Failed to delete order.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl p-8">
      {/* Products */}

      <div className="mb-10">
        <h1 className="mb-6 text-3xl font-bold">Products</h1>

        {loading ? (
          <div className="text-center py-10">Loading products...</div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl border bg-white p-5 shadow-sm"
                >
                  <h2 className="text-xl font-semibold">{product.name}</h2>

                  <p className="mt-2 text-lg font-medium text-blue-600">
                    ₹ {product.price}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Stock : {product.stock}
                  </p>

                  <button
                    disabled={product.stock <= 0}
                    onClick={() => handleBuy(product)}
                    className="mt-5 w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                  >
                    {product.stock > 0 ? "Buy Now" : "Out of Stock"}
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                disabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="rounded border px-4 py-2 disabled:opacity-50"
              >
                Previous
              </button>

              <span className="font-medium">
                {page} / {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded border px-4 py-2 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      {/* Orders */}

      <div>
        <h2 className="mb-5 text-3xl font-bold">My Orders</h2>

        <div className="overflow-x-auto rounded-lg border">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-3">ID</th>
                <th className="border px-4 py-3">Product</th>
                <th className="border px-4 py-3">Quantity</th>
                <th className="border px-4 py-3">Total Amount</th>
                <th className="border px-4 py-3">Status</th>
                <th className="border px-4 py-3">Created</th>
                <th className="border px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.length ? (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td className="border px-4 py-3 text-center">{order.id}</td>

                    <td className="border px-4 py-3 text-center">
                      {order.product?.name ?? `#${order.productId}`}
                    </td>

                    <td className="border px-4 py-3 text-center">
                      {order.quantity}
                    </td>

                    <td className="border px-4 py-3 text-center">
                      ₹ {order.totalAmount}
                    </td>

                    <td className="border px-4 py-3 text-center">
                      <span className="rounded bg-blue-100 px-3 py-1 text-blue-700">
                        {order.status}
                      </span>
                    </td>

                    <td className="border px-4 py-3 text-center">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                    <td className="border px-4 py-3 text-center">
                      <button
                        onClick={() => handleDelete(order.id)}
                        className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Order Dialog */}

      <CreateOrderDialog
        open={openDialog}
        product={selectedProduct}
        onClose={() => {
          setOpenDialog(false);
          setSelectedProduct(null);
        }}
        onSuccess={() => {
          loadOrders();
          loadProducts(); // refresh stock
        }}
      />
    </div>
  );
}
