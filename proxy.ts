import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  // Routes that require authentication
  const protectedRoutes = ["/checkout", "/orders", "/review"];

  // Routes that require admin access
  const adminRoutes = ["/dashboard"];

  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const isAdminRoute = adminRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // Normal authenticated routes

  if (isProtectedRoute && !isLoggedIn) {
    const loginUrl = new URL("/signin", req.url);

    loginUrl.searchParams.set("callbackUrl", pathname);

    return NextResponse.redirect(loginUrl);
  }

  // Admin-only routes

  if (isAdminRoute) {
    // Not logged in
    if (!isLoggedIn) {
      const loginUrl = new URL("/signin", req.url);

      loginUrl.searchParams.set("callbackUrl", pathname);

      return NextResponse.redirect(loginUrl);
    }

    // Logged in but NOT admin
    if (req.auth?.user?.role !== "admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/checkout/:path*",
    "/orders/:path*",
    "/review/:path*",
  ],
};
