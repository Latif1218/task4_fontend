"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAllVendors } from "@/store/slices/adminSlice";
import Spinner from "@/components/ui/Spinner";

export default function AdminVendorsPage() {
  const dispatch = useAppDispatch();
  const { vendors, loading } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAllVendors());
  }, [dispatch]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">সব Vendors</h1>
      <div className="mt-6 overflow-x-auto rounded-card border border-line bg-white">
        {loading ? (
          <Spinner />
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-canvas text-left text-charcoal/60">
              <tr>
                <th className="px-4 py-3">Business Name</th>
                <th className="px-4 py-3">মালিক</th>
                <th className="px-4 py-3">ফোন</th>
                <th className="px-4 py-3">Rating</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium text-ink">{v.business_name}</td>
                  <td className="px-4 py-3 text-charcoal/70">{v.user.full_name}</td>
                  <td className="px-4 py-3 text-charcoal/70">{v.phone}</td>
                  <td className="px-4 py-3 text-charcoal/70">{v.rating.toFixed(1)} ★</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
