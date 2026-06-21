export type UserRole = "admin" | "vendor" | "user";

export interface User {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export interface Vendor {
  id: string;
  business_name: string;
  description?: string;
  phone?: string;
  address?: string;
  rating: number;
  user: User;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Service {
  id: string;
  vendor_id: string;
  title: string;
  description?: string;
  price: number;
  image_url?: string;
  is_active: boolean;
  category: Category;
  created_at: string;
}

export type OrderStatus = "pending" | "paid" | "confirmed" | "completed" | "cancelled";

export interface Order {
  id: string;
  user_id: string;
  service: Service;
  quantity: number;
  total_amount: number;
  status: OrderStatus;
  note?: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  order_id: string;
  amount: number;
  payment_method: string;
  transaction_ref: string;
  status: "success" | "failed" | "pending";
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface ApiError {
  detail: string;
}
