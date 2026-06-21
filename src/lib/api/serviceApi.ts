import api from "@/lib/axios";
import { Category, Service } from "@/types";

export interface ServiceFilters {
  search?: string;
  category_id?: string;
  skip?: number;
  limit?: number;
}

export interface ServicePayload {
  title: string;
  description?: string;
  price: number;
  image_url?: string;
  category_id: string;
}

export const serviceApi = {
  list: (filters: ServiceFilters = {}) =>
    api.get<Service[]>("/services/", { params: filters }),

  getById: (id: string) => api.get<Service>(`/services/${id}`),

  create: (payload: ServicePayload) => api.post<Service>("/services/", payload),

  update: (id: string, payload: Partial<ServicePayload> & { is_active?: boolean }) =>
    api.put<Service>(`/services/${id}`, payload),

  remove: (id: string) => api.delete(`/services/${id}`),

  myServices: () => api.get<Service[]>("/services/vendor/my-services"),

  categories: () => api.get<Category[]>("/categories/"),
};
