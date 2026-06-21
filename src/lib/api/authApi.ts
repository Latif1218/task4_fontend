import api from "@/lib/axios";
import { AuthResponse, User } from "@/types";

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
  role: "vendor" | "user";
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const authApi = {
  register: (payload: RegisterPayload) =>
    api.post<User>("/auth/register", payload),

  login: (payload: LoginPayload) =>
    api.post<AuthResponse>("/auth/login", payload),

  me: () => api.get<User>("/auth/me"),
};
