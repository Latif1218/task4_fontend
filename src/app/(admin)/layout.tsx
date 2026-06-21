"use client";

import { CreditCard, LayoutDashboard, Package, Store, Users } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import DashboardShell from "@/components/layout/DashboardShell";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/vendors", label: "Vendors", icon: Store },
  { href: "/admin/services", label: "Services", icon: Package },
  { href: "/admin/transactions", label: "Transactions", icon: CreditCard },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <Navbar />
      <DashboardShell sidebar={<Sidebar heading="Admin Panel" links={links} />}>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}
