"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { createService, fetchCategories } from "@/store/slices/serviceSlice";
import ServiceForm from "@/components/vendor/ServiceForm";
import Card from "@/components/ui/Card";

export default function NewServicePage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { categories } = useAppSelector((s) => s.service);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSubmit = async (data: any) => {
    const result = await dispatch(createService(data));
    if (createService.fulfilled.match(result)) {
      toast.success("সার্ভিস তৈরি হয়েছে!");
      router.push("/vendor/services");
    } else {
      toast.error(result.payload as string);
    }
  };

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl font-bold text-ink">নতুন সার্ভিস যুক্ত করুন</h1>
      <Card className="mt-6">
        <ServiceForm categories={categories} loading={false} onSubmit={handleSubmit} />
      </Card>
    </div>
  );
}
