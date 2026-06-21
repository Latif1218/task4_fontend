"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser } from "@/store/slices/authSlice";
import { ROLE_HOME_ROUTE } from "@/constants/roles";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loading } = useAppSelector((s) => s.auth);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));

    if (loginUser.fulfilled.match(result)) {
      toast.success("সফলভাবে লগইন হয়েছে!");
      const nextPath = searchParams.get("next");
      const role = result.payload.user.role;
      router.push(nextPath || ROLE_HOME_ROUTE[role]);
    } else {
      toast.error((result.payload as string) || "লগইন ব্যর্থ হয়েছে");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
        placeholder="••••••••"
        required
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <Button type="submit" loading={loading} className="mt-2 w-full">
        লগইন করুন
      </Button>
      <p className="text-center text-sm text-charcoal/70">
        অ্যাকাউন্ট নেই?{" "}
        <Link href="/register" className="font-medium text-ink underline">
          রেজিস্ট্রেশন করুন
        </Link>
      </p>
    </form>
  );
}
