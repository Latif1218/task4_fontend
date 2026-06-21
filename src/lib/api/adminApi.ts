import api from "@/lib/axios";
import { Order, Service, Transaction, User, Vendor } from "@/types";

export const adminApi = {
  users: () => api.get<User[]>("/admin/users"),
  vendors: () => api.get<Vendor[]>("/admin/vendors"),
  services: () => api.get<Service[]>("/admin/services"),
  orders: () => api.get<Order[]>("/admin/orders"),
  transactions: () => api.get<Transaction[]>("/admin/transactions"),
};
