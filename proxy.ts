import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";

// First line of defence: runs before a page loads and only reads the signed
// session. Server Components, Route Handlers and Server Actions still check
// the session and role themselves.
const { auth } = NextAuth(authConfig);

const homeFor = { CUSTOMER: "/customer", VET: "/vet", ADMIN: "/admin" } as const;

export default auth((req) => {
  const { pathname, search } = req.nextUrl;
  const role = req.auth?.user?.role;

  //Logged-in users have no reason to see the login or signup pages.
  if (pathname === "/login" || pathname === "/signup") {
    return role ? NextResponse.redirect(new URL(homeFor[role], req.url)) : NextResponse.next();
  }

  const needed = pathname.startsWith("/admin") ? "ADMIN" : pathname.startsWith("/vet") ? "VET" : "CUSTOMER";

  if (!role) {
    const login = new URL("/login", req.url);
    login.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(login);
  }
  if (role !== needed) return NextResponse.redirect(new URL(homeFor[role], req.url));
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/login", "/signup", "/admin/:path*", "/vet/:path*",
    "/customer/:path*", "/adopted-pets/:path*", "/rehome/:path*", "/book-appt/:path*",
    "/upcoming-appt/:path*", "/cancel-appt/:path*", "/modify-appt/:path*", "/profile/:path*",
  ],
};
