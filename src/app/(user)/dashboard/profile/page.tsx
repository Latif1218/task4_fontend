"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { useAppSelector } from "@/store/hooks";
import api from "@/lib/axios";
import { getErrorMessage } from "@/lib/utils";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function UserProfilePage() {
  const { user } = useAppSelector((s) => s.auth);
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put("/users/profile/me", { full_name: fullName });
      toast.success("প্রোফাইল Update হয়েছে! Refresh দিলে পরিবর্তন দেখতে পারবেন");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="font-display text-2xl font-bold text-ink">প্রোফাইল</h1>
      <p className="mt-1 text-sm text-charcoal/60">আপনার তথ্য পরিবর্তন করুন</p>

      <Card className="mt-6">
        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <Input
            label="পূর্ণ নাম"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input label="ইমেইল" value={user?.email || ""} disabled />
          <Input label="Role" value={user?.role || ""} disabled />
          <Button type="submit" loading={loading} className="mt-2">
            পরিবর্তন সংরক্ষণ করুন
          </Button>
        </form>
      </Card>
    </div>
  );
}
