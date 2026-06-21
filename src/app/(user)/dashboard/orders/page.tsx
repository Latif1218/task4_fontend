"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMyOrders } from "@/store/slices/orderSlice";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate, statusColor } from "@/lib/utils";

export default function MyOrdersPage() {
  const dispatch = useAppDispatch();
  const { myOrders, loading } = useAppSelector((s) => s.order);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">আমার অর্ডার</h1>
      <p className="mt-1 text-sm text-charcoal/60">আপনার সব বুকিং-এর হিস্টরি</p>

      <div className="mt-6 flex flex-col gap-4">
        {loading && <Spinner />}
        {!loading && myOrders.length === 0 && (
          <p className="text-sm text-charcoal/50">এখনো কোনো অর্ডার করা হয়নি।</p>
        )}
        {myOrders.map((order) => (
          <Card key={order.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-ink">{order.service.title}</p>
              <p className="text-xs text-charcoal/50">{formatDate(order.created_at)}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display font-semibold text-ink">
                {formatCurrency(order.total_amount)}
              </span>
              <Badge className={statusColor(order.status)}>{order.status}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
