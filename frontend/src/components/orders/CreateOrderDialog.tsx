"use client";

import { useEffect, useState } from "react";
import { createOrder } from "@/services/order.service";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface CreateOrderDialogProps {
  open: boolean;
  product: Product | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateOrderDialog({
  open,
  product,
  onClose,
  onSuccess,
}: CreateOrderDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setQuantity(1);
    }
  }, [open]);

  if (!open || !product) return null;

  const total = quantity * product.price;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createOrder({
        productId: product.id,
        quantity,
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-xl bg-white shadow-lg">
        <div className="border-b p-5">
          <h2 className="text-xl font-semibold">Create Order</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 p-6">
            <div>
              <label className="mb-2 block text-sm font-medium">Product</label>

              <input
                readOnly
                value={product.name}
                className="w-full rounded-lg border bg-gray-100 px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Price</label>

              <input
                readOnly
                value={`₹ ${product.price}`}
                className="w-full rounded-lg border bg-gray-100 px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Quantity</label>

              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full rounded-lg border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Total</label>

              <input
                readOnly
                value={`₹ ${total}`}
                className="w-full rounded-lg border bg-gray-100 px-3 py-2 font-semibold"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t p-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2"
            >
              Cancel
            </button>

            <button
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              {loading ? "Creating..." : "Create Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
