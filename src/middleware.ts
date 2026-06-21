import { NextRequest, NextResponse } from "next/server";

// কোন Path-এর জন্য কোন Role(s) Allowed
const PROTECTED_ROUTES: { prefix: string; roles: string[] }[] = [
  { prefix: "/dashboard", roles: ["user"] },
  { prefix: "/vendor", roles: ["vendor"] },
  { prefix: "/admin", roles: ["admin"] },
];

const AUTH_ONLY_ROUTES = ["/checkout"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("access_token")?.value;
  const role = request.cookies.get("user_role")?.value;

  // ১. Role-Specific Protected Route Check (Dashboard/Vendor/Admin)
  const matchedRoute = PROTECTED_ROUTES.find((r) => pathname.startsWith(r.prefix));
  if (matchedRoute) {
    if (!token) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (!role || !matchedRoute.roles.includes(role)) {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  // ২. Login করা থাকলেও যেকোনো Authenticated Route (যেমন Checkout)
  const needsAuthOnly = AUTH_ONLY_ROUTES.some((r) => pathname.startsWith(r));
  if (needsAuthOnly && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ৩. Login/Register Page-এ Already Logged-in User গেলে নিজের Dashboard-এ পাঠানো
  if ((pathname === "/login" || pathname === "/register") && token && role) {
    const homeMap: Record<string, string> = {
      admin: "/admin",
      vendor: "/vendor",
      user: "/dashboard",
    };
    return NextResponse.redirect(new URL(homeMap[role] || "/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/vendor/:path*", "/admin/:path*", "/checkout/:path*", "/login", "/register"],
};
