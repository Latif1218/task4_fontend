"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchVendorProfile, setupVendorProfile } from "@/store/slices/vendorSlice";
import { fetchMyServices } from "@/store/slices/serviceSlice";
import { fetchVendorOrders } from "@/store/slices/orderSlice";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency } from "@/lib/utils";

export default function VendorOverviewPage() {
  const dispatch = useAppDispatch();
  const { profile, profileExists, loading } = useAppSelector((s) => s.vendor);
  const { myServices } = useAppSelector((s) => s.service);
  const { vendorOrders } = useAppSelector((s) => s.order);

  const [form, setForm] = useState({ business_name: "", description: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchVendorProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profileExists) {
      dispatch(fetchMyServices());
      dispatch(fetchVendorOrders());
    }
  }, [dispatch, profileExists]);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await dispatch(setupVendorProfile(form));
    if (setupVendorProfile.fulfilled.match(result)) {
      toast.success("Vendor Profile তৈরি হয়েছে!");
    } else {
      toast.error(result.payload as string);
    }
    setSubmitting(false);
  };

  if (loading || profileExists === null) return <Spinner />;

  // Profile তৈরি না থাকলে আগে Setup করাতে হবে
  if (!profileExists) {
    return (
      <div className="max-w-md">
        <h1 className="font-display text-2xl font-bold text-ink">আপনার Business Profile তৈরি করুন</h1>
        <p className="mt-1 text-sm text-charcoal/60">
          সার্ভিস লিস্ট করার আগে এই তথ্যগুলো দিতে হবে
        </p>
        <Card className="mt-6">
          <form onSubmit={handleSetup} className="flex flex-col gap-4">
            <Input
              label="Business Name"
              required
              value={form.business_name}
              onChange={(e) => setForm({ ...form, business_name: e.target.value })}
            />
            <Input
              label="Phone"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <Input
              label="Address"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-charcoal">বিবরণ</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-card border border-line bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/60 focus:border-marigold"
              />
            </div>
            <Button type="submit" loading={submitting}>
              Profile তৈরি করুন
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  const totalEarning = vendorOrders
    .filter((o) => o.status !== "cancelled" && o.status !== "pending")
    .reduce((sum, o) => sum + o.total_amount, 0);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">
        স্বাগতম, {profile?.business_name} 👋
      </h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-charcoal/60">মোট সার্ভিস</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{myServices.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-charcoal/60">মোট অর্ডার</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{vendorOrders.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-charcoal/60">আনুমানিক আয়</p>
          <p className="mt-1 font-display text-2xl font-bold text-teal">
            {formatCurrency(totalEarning)}
          </p>
        </Card>
      </div>
    </div>
  );
}
