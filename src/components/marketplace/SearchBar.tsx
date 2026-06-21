"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchBar({
  defaultValue = "",
  onSearch,
}: {
  defaultValue?: string;
  onSearch: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
      />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="কী সার্ভিস খুঁজছেন? যেমন: AC Repair, House Cleaning..."
        className="w-full rounded-card border border-line bg-white py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/60 focus:border-marigold"
      />
    </form>
  );
}
