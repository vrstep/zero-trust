import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // RBAC Logic
    if (path.startsWith("/admin") && token?.role !== "admin") {
      // If user tries to access Admin area but isn't Admin -> Redirect to dashboard
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token, // Requires login for all matched paths
    },
  }
);

// Protect these routes
export const config = { matcher: ["/dashboard/:path*", "/admin/:path*", "/profile/:path*"] };