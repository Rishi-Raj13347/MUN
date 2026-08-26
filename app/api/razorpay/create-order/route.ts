import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { getRazorpayInstance } from "@/lib/razorpay";
import { getFeeAmountINR, toPaise } from "@/lib/config/pricing";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const limiter = rateLimit(req, { limit: 15, windowMs: 10 * 60 * 1000 });
    if (!limiter.success) {
      return NextResponse.json({ error: "Too many payment requests. Please wait a moment." }, { status: 429 });
    }

    const body = await req.json();
    const { registrationId } = body;

    if (!registrationId) {
      return NextResponse.json({ error: "Registration ID is required" }, { status: 400 });
    }

    const supabase = await createAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database connection failed" }, { status: 503 });
    }

    // 1. Fetch registration details
    const { data: reg, error: regError } = await supabase
      .from('registrations')
      .select('id, delegate_name, email, phone, type, payment_status, status, allotted_country, allotted_committee_id')
      .eq('id', registrationId)
      .single();

    if (regError || !reg) {
      return NextResponse.json({ error: "Registration record not found" }, { status: 404 });
    }

    if (reg.payment_status === 'paid') {
      return NextResponse.json({ 
        error: "This registration has already been paid and confirmed.",
        alreadyPaid: true 
      }, { status: 400 });
    }

    // 2. Calculate fee amount
    const feeINR = getFeeAmountINR(reg.type as "individual" | "school");
    const amountPaise = toPaise(feeINR);

    const razorpay = getRazorpayInstance();
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "";

    // 3. Create Razorpay order (or fallback to simulated order in mock/dev mode if keys not set)
    let orderId: string;
    let isSimulated = false;

    if (razorpay) {
      try {
        const order = await razorpay.orders.create({
          amount: amountPaise,
          currency: "INR",
          receipt: `mun_${reg.id.replace(/-/g, '').slice(0, 20)}`,
          notes: {
            registration_id: reg.id,
            delegate_name: reg.delegate_name,
            email: reg.email,
            phone: reg.phone,
            type: reg.type,
          }
        });
        orderId = order.id;
      } catch (err: any) {
        console.error("Razorpay order creation error:", err);
        return NextResponse.json({ 
          error: `Razorpay Error: ${err?.error?.description || err.message || "Failed to create order"}` 
        }, { status: 500 });
      }
    } else {
      // Mock / Simulated dev mode for environments where Razorpay keys haven't been pasted yet
      orderId = `order_sim_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      isSimulated = true;
      console.warn("Using simulated Razorpay order because API keys are not configured in environment variables.");
    }

    // 4. Update registration row with order ID
    await supabase
      .from('registrations')
      .update({
        razorpay_order_id: orderId,
        amount_paid: feeINR
      })
      .eq('id', registrationId);

    return NextResponse.json({
      success: true,
      orderId,
      amount: amountPaise,
      amountINR: feeINR,
      currency: "INR",
      keyId,
      isSimulated,
      delegate: {
        name: reg.delegate_name,
        email: reg.email,
        phone: reg.phone
      }
    });

  } catch (err: any) {
    console.error("Create Order Error:", err);
    return NextResponse.json({ error: err.message || "Failed to create payment order" }, { status: 500 });
  }
}
