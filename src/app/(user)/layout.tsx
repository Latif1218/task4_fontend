"use client";

import { LayoutDashboard, ListOrdered, UserCircle } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import DashboardShell from "@/components/layout/DashboardShell";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/orders", label: "আমার অর্ডার", icon: ListOrdered },
  { href: "/dashboard/profile", label: "প্রোফাইল", icon: UserCircle },
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <Navbar />
      <DashboardShell sidebar={<Sidebar heading="User Dashboard" links={links} />}>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}
