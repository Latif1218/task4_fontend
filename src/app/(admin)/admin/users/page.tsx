"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAllUsers } from "@/store/slices/adminSlice";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { formatDate } from "@/lib/utils";

export default function AdminUsersPage() {
  const dispatch = useAppDispatch();
  const { users, loading } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">সব Users</h1>
      <div className="mt-6 overflow-x-auto rounded-card border border-line bg-white">
        {loading ? (
          <Spinner />
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-canvas text-left text-charcoal/60">
              <tr>
                <th className="px-4 py-3">নাম</th>
                <th className="px-4 py-3">ইমেইল</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Join Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium text-ink">{u.full_name}</td>
                  <td className="px-4 py-3 text-charcoal/70">{u.email}</td>
                  <td className="px-4 py-3">
                    <Badge className="bg-ink/10 text-ink">{u.role}</Badge>
                  </td>
                  <td className="px-4 py-3 text-charcoal/60">{formatDate(u.created_at)}</td>
                  <td className="px-4 py-3">
                    <Badge className={u.is_active ? "bg-teal/10 text-teal" : "bg-red-100 text-red-700"}>
                      {u.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
