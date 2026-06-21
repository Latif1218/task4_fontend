"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchVendorOrders, updateOrderStatus } from "@/store/slices/orderSlice";
import { OrderStatus } from "@/types";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate, statusColor } from "@/lib/utils";

const NEXT_STATUS: Record<string, OrderStatus | null> = {
  paid: "confirmed",
  confirmed: "completed",
  completed: null,
  pending: null,
  cancelled: null,
};

export default function VendorOrdersPage() {
  const dispatch = useAppDispatch();
  const { vendorOrders, loading } = useAppSelector((s) => s.order);

  useEffect(() => {
    dispatch(fetchVendorOrders());
  }, [dispatch]);

  const handleAdvance = async (orderId: string, status: OrderStatus) => {
    const result = await dispatch(updateOrderStatus({ orderId, status }));
    if (updateOrderStatus.fulfilled.match(result)) {
      toast.success("Order Status Update হয়েছে");
    } else {
      toast.error(result.payload as string);
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">প্রাপ্ত অর্ডার</h1>
      <p className="mt-1 text-sm text-charcoal/60">গ্রাহকদের কাছ থেকে আসা সব Order</p>

      <div className="mt-6 flex flex-col gap-4">
        {loading && <Spinner />}
        {!loading && vendorOrders.length === 0 && (
          <p className="text-sm text-charcoal/50">এখনো কোনো অর্ডার আসেনি।</p>
        )}
        {vendorOrders.map((order) => {
          const next = NEXT_STATUS[order.status];
          return (
            <Card key={order.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium text-ink">{order.service.title}</p>
                <p className="text-xs text-charcoal/50">{formatDate(order.created_at)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display font-semibold text-ink">
                  {formatCurrency(order.total_amount)}
                </span>
                <Badge className={statusColor(order.status)}>{order.status}</Badge>
                {next && (
                  <button
                    onClick={() => handleAdvance(order.id, next)}
                    className="text-xs font-medium text-teal underline"
                  >
                    {next === "confirmed" ? "Confirm করুন" : "Complete করুন"}
                  </button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
