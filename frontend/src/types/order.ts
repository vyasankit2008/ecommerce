export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Order {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  totalAmount: number;
  status: string;
  createdAt: string;

  product?: Product;
}

export interface CreateOrderDto {
  customerName: string;
  productName: string;
  quantity: number;
  price: number;
  status: string;
}

export interface UpdateOrderStatusDto {
  status: string;
}
