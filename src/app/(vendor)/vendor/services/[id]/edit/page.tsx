"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCategories, updateServiceThunk } from "@/store/slices/serviceSlice";
import { serviceApi } from "@/lib/api/serviceApi";
import { Service } from "@/types";
import ServiceForm from "@/components/vendor/ServiceForm";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";
import { getErrorMessage } from "@/lib/utils";

export default function EditServicePage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { categories } = useAppSelector((s) => s.service);

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchCategories());
    serviceApi
      .getById(id)
      .then((res) => setService(res.data))
      .catch((err) => toast.error(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [dispatch, id]);

  const handleSubmit = async (data: any) => {
    const result = await dispatch(updateServiceThunk({ id, payload: data }));
    if (updateServiceThunk.fulfilled.match(result)) {
      toast.success("সার্ভিস Update হয়েছে!");
      router.push("/vendor/services");
    } else {
      toast.error(result.payload as string);
    }
  };

  if (loading || !service) return <Spinner />;

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl font-bold text-ink">সার্ভিস Edit করুন</h1>
      <Card className="mt-6">
        <ServiceForm
          categories={categories}
          initialData={service}
          loading={false}
          onSubmit={handleSubmit}
        />
      </Card>
    </div>
  );
}
