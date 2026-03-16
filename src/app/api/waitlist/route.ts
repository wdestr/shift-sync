import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// --- In-memory rate limiter ---
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // 5 requests per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// Periodic cleanup to prevent memory leak
if (typeof globalThis !== "undefined") {
  const cleanupKey = "__waitlist_cleanup";
  if (!(globalThis as Record<string, unknown>)[cleanupKey]) {
    (globalThis as Record<string, unknown>)[cleanupKey] = true;
    setInterval(() => {
      const now = Date.now();
      for (const [key, value] of rateLimitMap) {
        if (now > value.resetTime) {
          rateLimitMap.delete(key);
        }
      }
    }, 60 * 1000);
  }
}

// --- Email validation ---
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function sanitizeEmail(raw: string): string {
  return raw.trim().toLowerCase().slice(0, 254);
}

// --- Route handler ---
export async function POST(request: NextRequest) {
  // Origin check (CSRF-like protection)
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  // Rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  // Parse body
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const email = sanitizeEmail(body.email ?? "");

  // Validate email
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  // Insert into Supabase
  const { error } = await supabase.from("waitlist").insert({ email });

  if (error) {
    // Unique constraint violation = duplicate
    if (error.code === "23505") {
      return NextResponse.json(
        { message: "You're already on the list!" },
        { status: 200 }
      );
    }
    console.error("Supabase insert error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { message: "Welcome aboard! We'll be in touch soon." },
    { status: 201 }
  );
}
