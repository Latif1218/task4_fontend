import api from "@/lib/axios";
import { Order, OrderStatus } from "@/types";

export interface CreateOrderPayload {
  service_id: string;
  quantity: number;
  note?: string;
}

export const orderApi = {
  create: (payload: CreateOrderPayload) => api.post<Order>("/orders/", payload),

  myOrders: () => api.get<Order[]>("/orders/my-orders"),

  vendorOrders: () => api.get<Order[]>("/orders/vendor-orders"),

  updateStatus: (orderId: string, status: OrderStatus) =>
    api.put<Order>(`/orders/${orderId}/status`, { status }),
};
