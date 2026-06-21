"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchAllOrdersAdmin,
  fetchAllServicesAdmin,
  fetchAllUsers,
  fetchAllVendors,
} from "@/store/slices/adminSlice";
import Card from "@/components/ui/Card";

export default function AdminOverviewPage() {
  const dispatch = useAppDispatch();
  const { users, vendors, services, orders } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAllUsers());
    dispatch(fetchAllVendors());
    dispatch(fetchAllServicesAdmin());
    dispatch(fetchAllOrdersAdmin());
  }, [dispatch]);

  const stats = [
    { label: "মোট Users", value: users.length },
    { label: "মোট Vendors", value: vendors.length },
    { label: "মোট Services", value: services.length },
    { label: "মোট Orders", value: orders.length },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Admin Overview</h1>
      <p className="mt-1 text-sm text-charcoal/60">পুরো Platform-এর সারসংক্ষেপ</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <p className="text-sm text-charcoal/60">{s.label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-ink">{s.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
