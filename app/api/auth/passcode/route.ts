import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const { passcode } = await req.json();
    const EXPECTED_PASSCODE = process.env.GUIDES_PASSCODE || "KPSMUN2026";

    if (passcode !== EXPECTED_PASSCODE) {
      return NextResponse.json({ error: "Incorrect passcode" }, { status: 401 });
    }

    const cookieStore = await cookies();
    // A simple soft-gate session token (not true auth, just a flag)
    cookieStore.set("kpsmun_guides_session", "granted", {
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
