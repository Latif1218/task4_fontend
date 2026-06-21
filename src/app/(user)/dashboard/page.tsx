"use client";

import { useEffect } from "react";
import Link from "next/link";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMyOrders } from "@/store/slices/orderSlice";
import Card from "@/components/ui/Card";
import { formatCurrency } from "@/lib/utils";

export default function UserDashboardPage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);
  const { myOrders } = useAppSelector((s) => s.order);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  const totalSpent = myOrders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total_amount, 0);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">
        স্বাগতম, {user?.full_name} 👋
      </h1>
      <p className="mt-1 text-sm text-charcoal/60">আপনার সব Activity এক নজরে</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-charcoal/60">মোট অর্ডার</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{myOrders.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-charcoal/60">মোট খরচ</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {formatCurrency(totalSpent)}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-charcoal/60">নতুন সার্ভিস খুঁজুন</p>
          <Link href="/services" className="mt-1 inline-block text-sm font-medium text-teal underline">
            মার্কেটপ্লেস দেখুন →
          </Link>
        </Card>
      </div>
    </div>
  );
}
