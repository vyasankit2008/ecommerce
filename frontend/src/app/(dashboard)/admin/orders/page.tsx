"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteOrder, getOrders } from "@/services/order.service";
import { Order } from "@/types/order";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmed) return;

    try {
      await deleteOrder(id);
      setOrders((prev) => prev.filter((order) => order.id !== id));
    } catch (err) {
      console.error(err);
      alert("Unable to delete order.");
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.product?.name?.toLowerCase().includes(search.toLowerCase()) ||
        order.id.toString().includes(search);

      const matchesStatus =
        statusFilter === "ALL" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.totalAmount),
    0,
  );

  if (loading) {
    return (
      <div className="p-6 text-center text-lg font-medium">
        Loading orders...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        {error}

        <button
          onClick={fetchOrders}
          className="ml-4 rounded bg-blue-600 px-4 py-2 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <h1 className="text-3xl font-bold">Orders</h1>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="mt-2 text-3xl font-bold">{orders.length}</h2>
        </div>

        <div className="rounded-lg border bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Revenue</p>
          <h2 className="mt-2 text-3xl font-bold">
            ₹{totalRevenue.toFixed(2)}
          </h2>
        </div>

        <div className="rounded-lg border bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Pending</p>
          <h2 className="mt-2 text-3xl font-bold">
            {orders.filter((o) => o.status === "PENDING").length}
          </h2>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col gap-3 md:flex-row">
        <input
          className="flex-1 rounded border p-3"
          placeholder="Search by Order ID or Product Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded border p-3"
        >
          <option value="ALL">All Status</option>
          <option value="CREATED">Created</option>
          <option value="PENDING">Pending</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {/* Empty */}
      {filteredOrders.length === 0 ? (
        <div className="rounded-lg border bg-white p-10 text-center">
          <div className="text-6xl">📦</div>

          <h2 className="mt-4 text-xl font-semibold">No Orders Found</h2>

          <p className="mt-2 text-gray-500">
            There are no orders matching your search.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-white shadow">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-left">Quantity</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Total</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Created</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{order.id}</td>

                  <td className="px-4 py-3">{order.product?.name ?? "-"}</td>

                  <td className="px-4 py-3">{order.quantity}</td>

                  <td className="px-4 py-3">
                    ₹
                    {order.product?.price ?? order.totalAmount / order.quantity}
                  </td>

                  <td className="px-4 py-3 font-semibold">
                    ₹{order.totalAmount}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : order.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-700"
                            : order.status === "CANCELLED"
                              ? "bg-red-100 text-red-700"
                              : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
