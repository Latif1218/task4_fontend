import { ApiError } from "@/types";

export function formatCurrency(amount: number): string {
  return `৳${amount.toLocaleString("en-BD", { minimumFractionDigits: 0 })}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getErrorMessage(error: any): string {
  const apiError = error?.response?.data as ApiError | undefined;
  return apiError?.detail || "কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন";
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-blue-100 text-blue-800",
    confirmed: "bg-teal/10 text-teal",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
    success: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
  };
  return map[status] || "bg-gray-100 text-gray-800";
}
