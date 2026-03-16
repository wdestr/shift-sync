import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that are blocked during "Coming Soon" phase
const BLOCKED_ROUTES = ["/dashboard", "/feed", "/notifications", "/analytics"];

// Set to true to enable route blocking (Coming Soon mode)
const COMING_SOON_MODE = true;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block access to app pages — redirect to landing page
  if (COMING_SOON_MODE && BLOCKED_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Only run middleware on app routes, not on API routes, static files, or Next.js internals
  matcher: ["/dashboard/:path*", "/feed/:path*", "/notifications/:path*", "/analytics/:path*"],
};
