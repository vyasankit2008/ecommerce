"use client";

import { useState } from "react";
import { deleteOrder } from "@/services/order.service";

interface DeleteOrderDialogProps {
  open: boolean;
  orderId: number | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteOrderDialog({
  open,
  orderId,
  onClose,
  onSuccess,
}: DeleteOrderDialogProps) {
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleDelete = async () => {
    if (!orderId) return;

    try {
      setLoading(true);

      await deleteOrder(orderId);

      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to delete order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">Delete Order</h2>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <p className="text-gray-700">
            Are you sure you want to delete this order?
          </p>

          <p className="mt-3 text-sm text-red-600">
            This action cannot be undone.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t px-6 py-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
