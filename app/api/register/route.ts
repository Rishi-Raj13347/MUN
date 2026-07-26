import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      type, delegate_name, email, phone, school_name, 
      prior_conferences_count, awards_summary, 
      pref1, pref2, pref3 
    } = body;

    // Basic server-side validation
    if (!delegate_name || !email || !phone || !type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    // Mock successful registration
    const registrationId = "mock-reg-" + Date.now();
    
    // Simulate some delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ success: true, waitlisted: false, registrationId });
  } catch (err: any) {
    console.error("Registration Error:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
