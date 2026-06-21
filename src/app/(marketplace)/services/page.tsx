"use client";

import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCategories, fetchServices } from "@/store/slices/serviceSlice";
import SearchBar from "@/components/marketplace/SearchBar";
import CategoryFilter from "@/components/marketplace/CategoryFilter";
import ServiceGrid from "@/components/marketplace/ServiceGrid";
import Spinner from "@/components/ui/Spinner";

export default function ServicesPage() {
  const dispatch = useAppDispatch();
  const { services, categories, loading } = useAppSelector((s) => s.service);

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchServices({
        search: search || undefined,
        category_id: categoryId || undefined,
      })
    );
  }, [dispatch, search, categoryId]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <h1 className="font-display text-2xl font-bold text-ink">সার্ভিস মার্কেটপ্লেস</h1>
      <p className="mt-1 text-sm text-charcoal/60">আপনার প্রয়োজনীয় সার্ভিস খুঁজে নিন</p>

      <div className="mt-6 flex flex-col gap-4">
        <SearchBar defaultValue={search} onSearch={setSearch} />
        <CategoryFilter
          categories={categories}
          selected={categoryId}
          onSelect={setCategoryId}
        />
      </div>

      <div className="mt-8">
        {loading ? <Spinner label="সার্ভিস লোড হচ্ছে..." /> : <ServiceGrid services={services} />}
      </div>
    </div>
  );
}
