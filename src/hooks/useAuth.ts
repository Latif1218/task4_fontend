"use client";

import { useEffect } from "react";
import Cookies from "js-cookie";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCurrentUser } from "@/store/slices/authSlice";

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const token = Cookies.get("access_token");
    // Page Reload হলে Redux State খালি থাকে, কিন্তু Cookie-তে Token থাকলে
    // /auth/me Call করে আবার User Restore করা হচ্ছে
    if (token && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, user]);

  return { user, isAuthenticated, loading };
}
