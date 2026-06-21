"use client";

import { useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { deleteServiceThunk, fetchMyServices } from "@/store/slices/serviceSlice";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency } from "@/lib/utils";

export default function MyServicesPage() {
  const dispatch = useAppDispatch();
  const { myServices, loading } = useAppSelector((s) => s.service);

  useEffect(() => {
    dispatch(fetchMyServices());
  }, [dispatch]);

  const handleDelete = async (id: string) => {
    if (!confirm("আপনি কি নিশ্চিত এই সার্ভিস ডিলিট করতে চান?")) return;
    const result = await dispatch(deleteServiceThunk(id));
    if (deleteServiceThunk.fulfilled.match(result)) {
      toast.success("সার্ভিস ডিলিট হয়েছে");
    } else {
      toast.error(result.payload as string);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">আমার সার্ভিস</h1>
          <p className="mt-1 text-sm text-charcoal/60">তোমার লিস্ট করা সব সার্ভিস</p>
        </div>
        <Link href="/vendor/services/new">
          <Button>
            <Plus size={16} /> নতুন সার্ভিস
          </Button>
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {loading && <Spinner />}
        {!loading && myServices.length === 0 && (
          <p className="text-sm text-charcoal/50">এখনো কোনো সার্ভিস তৈরি করা হয়নি।</p>
        )}
        {myServices.map((service) => (
          <Card key={service.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-ink">{service.title}</p>
              <p className="text-xs text-charcoal/50">{service.category.name}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display font-semibold text-ink">
                {formatCurrency(service.price)}
              </span>
              <Badge className={service.is_active ? "bg-teal/10 text-teal" : "bg-gray-100 text-gray-500"}>
                {service.is_active ? "Active" : "Inactive"}
              </Badge>
              <Link href={`/vendor/services/${service.id}/edit`}>
                <Button variant="ghost" size="sm">
                  <Pencil size={14} />
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(service.id)}>
                <Trash2 size={14} className="text-danger" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
