"use client";

interface OrderStatusChipProps {
  status: string;
}

export default function OrderStatusChip({ status }: OrderStatusChipProps) {
  const getStatusStyle = (status: string) => {
    switch (status.toUpperCase()) {
      case "CREATED":
        return "bg-yellow-100 text-yellow-800 border border-yellow-300";

      case "PROCESSING":
        return "bg-blue-100 text-blue-800 border border-blue-300";

      case "SHIPPED":
        return "bg-purple-100 text-purple-800 border border-purple-300";

      case "DELIVERED":
        return "bg-green-100 text-green-800 border border-green-300";

      case "CANCELLED":
        return "bg-red-100 text-red-800 border border-red-300";

      default:
        return "bg-gray-100 text-gray-700 border border-gray-300";
    }
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        uppercase
        tracking-wide
        whitespace-nowrap
        ${getStatusStyle(status)}
      `}
    >
      {status}
    </span>
  );
}
