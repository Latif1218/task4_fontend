"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { MapPin, Star } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchServiceById } from "@/store/slices/serviceSlice";
import { formatCurrency } from "@/lib/utils";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";

export default function ServiceDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { selectedService, loading } = useAppSelector((s) => s.service);
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (id) dispatch(fetchServiceById(id));
  }, [dispatch, id]);

  const handleBookNow = () => {
    if (!isAuthenticated) {
      router.push(`/login?next=/checkout/${id}`);
      return;
    }
    if (user?.role !== "user") {
      router.push("/unauthorized");
      return;
    }
    router.push(`/checkout/${id}`);
  };

  if (loading || !selectedService) return <Spinner label="সার্ভিস তথ্য লোড হচ্ছে..." />;

  const service = selectedService;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-6">
      <div className="overflow-hidden rounded-card border border-line bg-white">
        <div className="h-64 w-full bg-line">
          {service.image_url ? (
            <Image
              src={service.image_url}
              alt={service.title}
              width={800}
              height={300}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-charcoal/40">
              কোনো ছবি দেওয়া হয়নি
            </div>
          )}
        </div>

        <div className="p-6">
          <span className="text-xs font-medium uppercase text-teal">
            {service.category.name}
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">{service.title}</h1>

          <div className="mt-3 flex items-center gap-4 text-sm text-charcoal/60">
            <span className="flex items-center gap-1">
              <Star size={14} className="text-marigold" />
              ভালো রেটিং দেওয়া Vendor
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={14} /> ঢাকা, বাংলাদেশ
            </span>
          </div>

          <p className="mt-4 text-charcoal/80">{service.description}</p>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
            <p className="font-display text-2xl font-bold text-ink">
              {formatCurrency(service.price)}
            </p>
            <Button size="lg" onClick={handleBookNow}>
              এখনই বুক করুন
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
