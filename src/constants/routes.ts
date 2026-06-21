export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  SERVICES: "/services",
  SERVICE_DETAILS: (id: string) => `/services/${id}`,
  CHECKOUT: (serviceId: string) => `/checkout/${serviceId}`,
  UNAUTHORIZED: "/unauthorized",

  USER_DASHBOARD: "/dashboard",
  USER_ORDERS: "/dashboard/orders",
  USER_PROFILE: "/dashboard/profile",

  VENDOR_DASHBOARD: "/vendor",
  VENDOR_SERVICES: "/vendor/services",
  VENDOR_NEW_SERVICE: "/vendor/services/new",
  VENDOR_EDIT_SERVICE: (id: string) => `/vendor/services/${id}/edit`,
  VENDOR_ORDERS: "/vendor/orders",

  ADMIN_DASHBOARD: "/admin",
  ADMIN_USERS: "/admin/users",
  ADMIN_VENDORS: "/admin/vendors",
  ADMIN_SERVICES: "/admin/services",
  ADMIN_TRANSACTIONS: "/admin/transactions",
};
