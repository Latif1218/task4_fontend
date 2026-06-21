"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAllTransactions } from "@/store/slices/adminSlice";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate, statusColor } from "@/lib/utils";

export default function AdminTransactionsPage() {
  const dispatch = useAppDispatch();
  const { transactions, loading } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAllTransactions());
  }, [dispatch]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Sandbox Transactions</h1>
      <div className="mt-6 overflow-x-auto rounded-card border border-line bg-white">
        {loading ? (
          <Spinner />
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-canvas text-left text-charcoal/60">
              <tr>
                <th className="px-4 py-3">Transaction Ref</th>
                <th className="px-4 py-3">পরিমাণ</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">তারিখ</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-ink">{t.transaction_ref}</td>
                  <td className="px-4 py-3 text-charcoal/70">{formatCurrency(t.amount)}</td>
                  <td className="px-4 py-3 text-charcoal/70">{t.payment_method}</td>
                  <td className="px-4 py-3">
                    <Badge className={statusColor(t.status)}>{t.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-charcoal/60">{formatDate(t.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
