import api from "@/lib/axios";
import { Vendor } from "@/types";

export interface VendorProfilePayload {
  business_name: string;
  description?: string;
  phone?: string;
  address?: string;
}

export const vendorApi = {
  setupProfile: (payload: VendorProfilePayload) =>
    api.post<Vendor>("/vendors/profile", payload),

  myProfile: () => api.get<Vendor>("/vendors/profile/me"),

  updateProfile: (payload: Partial<VendorProfilePayload>) =>
    api.put<Vendor>("/vendors/profile/me", payload),
};
