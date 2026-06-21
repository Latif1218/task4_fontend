"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAllServicesAdmin } from "@/store/slices/adminSlice";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency } from "@/lib/utils";

export default function AdminServicesPage() {
  const dispatch = useAppDispatch();
  const { services, loading } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAllServicesAdmin());
  }, [dispatch]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">সব Services</h1>
      <div className="mt-6 overflow-x-auto rounded-card border border-line bg-white">
        {loading ? (
          <Spinner />
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-canvas text-left text-charcoal/60">
              <tr>
                <th className="px-4 py-3">নাম</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">মূল্য</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium text-ink">{s.title}</td>
                  <td className="px-4 py-3 text-charcoal/70">{s.category.name}</td>
                  <td className="px-4 py-3 text-charcoal/70">{formatCurrency(s.price)}</td>
                  <td className="px-4 py-3">
                    <Badge className={s.is_active ? "bg-teal/10 text-teal" : "bg-gray-100 text-gray-500"}>
                      {s.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
