"use client";

import { useEffect, useState } from "react";

import { Category, Service } from "@/types";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface ServiceFormProps {
  categories: Category[];
  initialData?: Partial<Service>;
  loading: boolean;
  onSubmit: (data: {
    title: string;
    description: string;
    price: number;
    image_url: string;
    category_id: string;
  }) => void;
}

export default function ServiceForm({
  categories,
  initialData,
  loading,
  onSubmit,
}: ServiceFormProps) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    price: initialData?.price?.toString() || "",
    image_url: initialData?.image_url || "",
    category_id: initialData?.category?.id || "",
  });

  useEffect(() => {
    if (!form.category_id && categories.length > 0) {
      setForm((f) => ({ ...f, category_id: categories[0].id }));
    }
  }, [categories, form.category_id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      price: parseFloat(form.price),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="সার্ভিসের নাম"
        placeholder="যেমন: AC Repair Service"
        required
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-charcoal">বিবরণ</label>
        <textarea
          required
          rows={4}
          placeholder="সার্ভিসটি কী, কীভাবে দেওয়া হবে তা লিখুন"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-card border border-line bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/60 focus:border-marigold"
        />
      </div>

      <div className="flex gap-3">
        <Input
          label="মূল্য (৳)"
          type="number"
          min={0}
          required
          className="flex-1"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <div className="flex flex-1 flex-col gap-1.5">
          <label className="text-sm font-medium text-charcoal">ক্যাটাগরি</label>
          <select
            required
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            className="w-full rounded-card border border-line bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/60 focus:border-marigold"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Input
        label="ছবির URL (ঐচ্ছিক)"
        placeholder="https://..."
        value={form.image_url}
        onChange={(e) => setForm({ ...form, image_url: e.target.value })}
      />

      <Button type="submit" loading={loading} className="mt-2 w-full">
        সার্ভিস সংরক্ষণ করুন
      </Button>
    </form>
  );
}
