import api from "./api";
import { CreateOrderDto, Order, UpdateOrderStatusDto } from "@/types/order";

/**
 * Get All Orders
 */
export const getOrders = async (): Promise<Order[]> => {
  const response = await api.get("/orders");
  return response.data;
};

/**
 * Get Order By Id
 */
export const getOrder = async (id: number): Promise<Order> => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};

/**
 * Create Order
 */
export const createOrder = async (data: CreateOrderDto): Promise<Order> => {
  const response = await api.post("/orders", data);
  return response.data;
};

/**
 * Update Order Status
 */
export const updateOrderStatus = async (
  id: number,
  data: UpdateOrderStatusDto,
): Promise<Order> => {
  const response = await api.patch(`/orders/${id}/status`, data);

  return response.data;
};

/**
 * Delete Order
 */
export const deleteOrder = async (id: number): Promise<void> => {
  await api.delete(`/orders/${id}`);
};
