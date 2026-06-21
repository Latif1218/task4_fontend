"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface MockPaymentFormProps {
  loading: boolean;
  onSubmit: (data: {
    card_number: string;
    card_holder_name: string;
    expiry: string;
    cvv: string;
  }) => void;
}

export default function MockPaymentForm({ loading, onSubmit }: MockPaymentFormProps) {
  const [form, setForm] = useState({
    card_number: "",
    card_holder_name: "",
    expiry: "",
    cvv: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center gap-2 rounded-card bg-teal/10 px-3 py-2 text-xs text-teal">
        <ShieldCheck size={15} />
        এটা একটা Sandbox/Test Payment — কোনো আসল টাকা কাটা হবে না
      </div>

      <Input
        label="কার্ড হোল্ডারের নাম"
        placeholder="যেমন: Rahim Uddin"
        required
        value={form.card_holder_name}
        onChange={(e) => setForm({ ...form, card_holder_name: e.target.value })}
      />
      <Input
        label="কার্ড নাম্বার"
        placeholder="4242 4242 4242 4242"
        required
        maxLength={19}
        value={form.card_number}
        onChange={(e) => setForm({ ...form, card_number: e.target.value })}
      />
      <div className="flex gap-3">
        <Input
          label="মেয়াদ (MM/YY)"
          placeholder="12/28"
          required
          className="flex-1"
          value={form.expiry}
          onChange={(e) => setForm({ ...form, expiry: e.target.value })}
        />
        <Input
          label="CVV"
          placeholder="123"
          required
          maxLength={3}
          className="flex-1"
          value={form.cvv}
          onChange={(e) => setForm({ ...form, cvv: e.target.value })}
        />
      </div>

      <Button type="submit" variant="secondary" loading={loading} className="mt-2 w-full">
        Payment সম্পন্ন করুন
      </Button>
      <p className="text-center text-xs text-charcoal/40">
        টেস্ট করতে চাইলে: কার্ড নাম্বার 0000 দিয়ে শেষ করলে Payment Fail হবে
      </p>
    </form>
  );
}
