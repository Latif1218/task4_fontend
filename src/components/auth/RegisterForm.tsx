"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { registerUser } from "@/store/slices/authSlice";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function RegisterForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading } = useAppSelector((s) => s.auth);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "user" as "user" | "vendor",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));

    if (registerUser.fulfilled.match(result)) {
      toast.success("Account তৈরি হয়েছে! এখন লগইন করুন");
      router.push("/login");
    } else {
      toast.error((result.payload as string) || "Registration ব্যর্থ হয়েছে");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="full_name"
        label="পূর্ণ নাম"
        placeholder="আপনার নাম"
        required
        value={form.full_name}
        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
      />
      <Input
        id="email"
        type="email"
        label="ইমেইল"
        placeholder="you@example.com"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Input
        id="password"
        type="password"
        label="পাসওয়ার্ড"
        placeholder="কমপক্ষে ৬ অক্ষর"
        required
        minLength={6}
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-charcoal">আপনি কীভাবে যুক্ত হতে চান?</label>
        <div className="flex gap-3">
          {(["user", "vendor"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setForm({ ...form, role: r })}
              className={`flex-1 rounded-card border px-4 py-2.5 text-sm font-medium transition-colors ${
                form.role === r
                  ? "border-marigold bg-marigold/10 text-ink"
                  : "border-line text-charcoal/70"
              }`}
            >
              {r === "user" ? "End-User (সার্ভিস নেব)" : "Vendor (সার্ভিস দেব)"}
            </button>
          ))}
        </div>
      </div>

      <Button type="submit" loading={loading} className="mt-2 w-full">
        রেজিস্ট্রেশন করুন
      </Button>
      <p className="text-center text-sm text-charcoal/70">
        অ্যাকাউন্ট আছে?{" "}
        <Link href="/login" className="font-medium text-ink underline">
          লগইন করুন
        </Link>
      </p>
    </form>
  );
}
