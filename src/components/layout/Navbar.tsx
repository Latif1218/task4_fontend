"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Menu, Search, User as UserIcon } from "lucide-react";
import { useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { ROLE_HOME_ROUTE } from "@/constants/roles";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-1.5">
          <span className="font-display text-xl font-bold text-ink">সেবা</span>
          <span className="h-2 w-2 rounded-full bg-marigold" />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link href="/services" className="text-sm text-charcoal hover:text-ink">
            সার্ভিস খুঁজুন
          </Link>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <Link
                href={ROLE_HOME_ROUTE[user.role]}
                className="flex items-center gap-1.5 text-sm text-charcoal hover:text-ink"
              >
                <UserIcon size={16} />
                {user.full_name}
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut size={15} /> Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  লগইন
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="secondary" size="sm">
                  রেজিস্ট্রেশন
                </Button>
              </Link>
            </div>
          )}
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu খুলুন"
        >
          <Menu size={22} />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-line bg-canvas px-4 py-3 md:hidden">
          <Link href="/services" className="block py-2 text-sm text-charcoal">
            সার্ভিস খুঁজুন
          </Link>
          {isAuthenticated && user ? (
            <>
              <Link href={ROLE_HOME_ROUTE[user.role]} className="block py-2 text-sm text-charcoal">
                আমার Dashboard
              </Link>
              <button onClick={handleLogout} className="block py-2 text-sm text-danger">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="block py-2 text-sm text-charcoal">
                লগইন
              </Link>
              <Link href="/register" className="block py-2 text-sm text-charcoal">
                রেজিস্ট্রেশন
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
