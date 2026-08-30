import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createGuidesSessionToken } from "@/lib/session";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    // Enforce rate limit: max 5 attempts per 10 minutes per IP
    const limiter = rateLimit(req, { limit: 5, windowMs: 10 * 60 * 1000 });
    if (!limiter.success) {
      return NextResponse.json(
        { error: "Too many passcode attempts. Please wait 10 minutes before trying again." },
        { 
          status: 429,
          headers: {
            "Retry-After": Math.ceil((limiter.reset - Date.now()) / 1000).toString(),
          }
        }
      );
    }

    const { passcode } = await req.json();
    const EXPECTED_PASSCODE = process.env.GUIDES_PASSCODE || (process.env.NODE_ENV === "production" ? "" : "CONCLAVE2026");

    if (!EXPECTED_PASSCODE) {
      console.error("GUIDES_PASSCODE environment variable is not configured");
      return NextResponse.json(
        { error: "Passcode service is currently unavailable. Please contact the Secretariat." },
        { status: 503 }
      );
    }

    if (!passcode || passcode.trim().toUpperCase() !== EXPECTED_PASSCODE.toUpperCase()) {
      return NextResponse.json({ error: "Incorrect passcode. Please check your delegate allotment letter or contact Secretariat." }, { status: 401 });
    }

    const cookieStore = await cookies();
    const token = await createGuidesSessionToken();
    
    // A secure soft-gate session token
    cookieStore.set("bdc_guides_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: "/",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
