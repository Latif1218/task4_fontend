"use client";

import { LayoutDashboard, ListOrdered, Package } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import DashboardShell from "@/components/layout/DashboardShell";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const links = [
  { href: "/vendor", label: "Overview", icon: LayoutDashboard },
  { href: "/vendor/services", label: "আমার সার্ভিস", icon: Package },
  { href: "/vendor/orders", label: "প্রাপ্ত অর্ডার", icon: ListOrdered },
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <Navbar />
      <DashboardShell sidebar={<Sidebar heading="Vendor Dashboard" links={links} />}>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}
