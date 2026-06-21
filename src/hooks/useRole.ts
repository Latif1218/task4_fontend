"use client";

import { UserRole } from "@/types";
import { useAppSelector } from "@/store/hooks";

export function useRole() {
  const { user } = useAppSelector((state) => state.auth);

  const hasRole = (...roles: UserRole[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return { role: user?.role, hasRole };
}
