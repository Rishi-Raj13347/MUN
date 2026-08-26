import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const limiter = rateLimit(req, { limit: 20, windowMs: 10 * 60 * 1000 });
    if (!limiter.success) {
      return NextResponse.json({ error: "Too many verification requests. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const { 
      registrationId, 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      isSimulated 
    } = body;

    if (!registrationId || !razorpay_order_id || !razorpay_payment_id) {
      return NextResponse.json({ error: "Missing required payment verification data" }, { status: 400 });
    }

    const supabase = await createAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database connection failed" }, { status: 503 });
    }

    // 1. Verify Payment Signature
    let isValid = false;

    if (isSimulated && (!process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_KEY_SECRET === "your_secret_here")) {
      // In local dev without keys, simulated payment is accepted
      isValid = true;
    } else {
      if (!razorpay_signature) {
        return NextResponse.json({ error: "Razorpay signature is missing" }, { status: 400 });
      }
      isValid = verifyPaymentSignature({
        order_id: razorpay_order_id,
        payment_id: razorpay_payment_id,
        signature: razorpay_signature
      });
    }

    if (!isValid) {
      return NextResponse.json({ error: "Invalid payment signature. Verification failed." }, { status: 400 });
    }

    // 2. Fetch Registration Record
    const { data: reg, error: regError } = await supabase
      .from('registrations')
      .select('id, delegate_name, email, phone, type, status, payment_status, allotted_country, allotted_committee_id, amount_paid')
      .eq('id', registrationId)
      .single();

    if (regError || !reg) {
      return NextResponse.json({ error: "Registration record not found" }, { status: 404 });
    }

    // 3. Update 'countries_portfolios' seat from 'pending' -> 'allotted'
    const { data: updatedSeats, error: seatError } = await supabase
      .from('countries_portfolios')
      .update({
        status: 'allotted',
        pending_since: null
      })
      .eq('registration_id', registrationId)
      .select('id, country_name, committee_id, committees(id, code, name)');

    if (seatError) {
      console.error("Error allotting seat in countries_portfolios:", seatError);
    }

    // Determine allotted seat info
    const allottedRow = updatedSeats && updatedSeats.length > 0 ? updatedSeats[0] : null;
    const committeeInfo = allottedRow?.committees as any;
    const countryName = allottedRow?.country_name || reg.allotted_country;
    const committeeCode = committeeInfo?.code || "";
    const committeeName = committeeInfo?.name || "";

    // 4. Update 'registrations' row to 'confirmed' & 'paid'
    const { error: updateRegError } = await supabase
      .from('registrations')
      .update({
        status: 'confirmed',
        payment_status: 'paid',
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature: razorpay_signature || 'simulated',
        allotted_country: countryName,
        allotted_committee_id: allottedRow?.committee_id || reg.allotted_committee_id
      })
      .eq('id', registrationId);

    if (updateRegError) {
      console.error("Error updating registration status:", updateRegError);
    }

    return NextResponse.json({
      success: true,
      verified: true,
      registrationId: reg.id,
      delegateName: reg.delegate_name,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      amount: reg.amount_paid,
      allotted: {
        country: countryName,
        committeeCode,
        committeeName
      }
    });

  } catch (err: any) {
    console.error("Payment Verification Error:", err);
    return NextResponse.json({ error: err.message || "Payment verification failed" }, { status: 500 });
  }
}
