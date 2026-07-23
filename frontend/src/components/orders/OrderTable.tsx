"use client";

import { Edit, Trash2 } from "lucide-react";
import OrderStatusChip from "./OrderStatusChip";

export interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  orderDate: string;
  image?: string;
}

interface OrderTableProps {
  orders: Order[];
  loading?: boolean;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export default function OrderTable({
  orders,
  loading = false,
  onEdit,
  onDelete,
}: OrderTableProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
        <p className="text-gray-500">Loading orders...</p>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
        <h3 className="text-lg font-semibold text-gray-700">No Orders Found</h3>

        <p className="mt-2 text-sm text-gray-500">
          Create your first order to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr className="text-left text-sm font-semibold text-gray-700">
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Product Name</th>
              <th className="px-6 py-4">Qty</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="transition hover:bg-gray-50">
                <td className="px-6 py-4">
                  <img
                    src={
                      order.image || "https://placehold.co/60x60?text=Product"
                    }
                    alt={order.productName}
                    className="h-14 w-14 rounded-lg border object-cover"
                  />
                </td>

                <td className="px-6 py-4 font-medium text-gray-800">
                  {order.orderNumber}
                </td>

                <td className="px-6 py-4 text-gray-700">
                  {order.customerName}
                </td>

                <td className="px-6 py-4 text-gray-700">{order.productName}</td>

                <td className="px-6 py-4">{order.quantity}</td>

                <td className="px-6 py-4 font-semibold">
                  ₹{order.totalPrice.toLocaleString()}
                </td>

                <td className="px-6 py-4">
                  <OrderStatusChip status={order.status} />
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                  {new Date(order.orderDate).toLocaleDateString()}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(order)}
                      className="rounded-lg border border-blue-200 p-2 text-blue-600 transition hover:bg-blue-50"
                    >
                      <Edit size={18} />
                    </button>

                    <button
                      onClick={() => onDelete(order)}
                      className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
