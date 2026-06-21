import { UserRole } from "@/types";

export const ROLES = {
  ADMIN: "admin" as UserRole,
  VENDOR: "vendor" as UserRole,
  USER: "user" as UserRole,
};

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin",
  vendor: "Vendor",
  user: "User",
};

export const ROLE_HOME_ROUTE: Record<UserRole, string> = {
  admin: "/admin",
  vendor: "/vendor",
  user: "/dashboard",
};
