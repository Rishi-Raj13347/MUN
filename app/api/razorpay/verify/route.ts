import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { rateLimit } from "@/lib/rate-limit";
import { getFeeAmountINR } from "@/lib/config/pricing";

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

    // 1. Verify Payment Signature.
    // The client-controlled `isSimulated` flag is honoured ONLY outside production —
    // otherwise anyone could self-certify a fake payment.
    const simulationAllowed = process.env.NODE_ENV !== "production";

    let isValid = false;
    if (isSimulated && simulationAllowed) {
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
      .select('id, delegate_name, email, phone, type, status, payment_status, allotted_country, allotted_committee_id, amount_paid, razorpay_order_id')
      .eq('id', registrationId)
      .single();

    if (regError || !reg) {
      return NextResponse.json({ error: "Registration record not found" }, { status: 404 });
    }

    // 2a. A genuine payment signature proves the order/payment pair is real — but not
    // that it belongs to THIS registration. Without this check, one paid order could
    // be replayed to confirm any other registration.
    if (reg.razorpay_order_id && reg.razorpay_order_id !== razorpay_order_id) {
      console.error(
        `Verify: order mismatch — registration ${registrationId} expects ${reg.razorpay_order_id}, got ${razorpay_order_id}`
      );
      return NextResponse.json({ error: "Payment order does not match this registration" }, { status: 400 });
    }

    // 2b. Idempotency: already paid → return the existing confirmation without re-mutating.
    if (reg.payment_status === 'paid') {
      return NextResponse.json({
        success: true,
        verified: true,
        alreadyConfirmed: true,
        registrationId: reg.id,
        delegateName: reg.delegate_name,
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        amount: reg.amount_paid,
        allotted: {
          country: reg.allotted_country,
          committeeCode: "",
          committeeName: ""
        }
      });
    }

    // 2c. Never confirm payment for waitlisted/expired registrations — money taken, no seat.
    if (reg.status !== 'submitted') {
      return NextResponse.json({
        error: "This registration is no longer eligible for payment. Please contact the organizers."
      }, { status: 409 });
    }

    // 2d. This payment ID must not already be consumed by another registration.
    const { data: reused } = await supabase
      .from('registrations')
      .select('id')
      .eq('razorpay_payment_id', razorpay_payment_id)
      .neq('id', registrationId)
      .limit(1);
    if (reused && reused.length > 0) {
      return NextResponse.json({ error: "This payment has already been processed elsewhere" }, { status: 409 });
    }

    // 3. Promote 'countries_portfolios' seat from 'pending' -> 'allotted'.
    // Only rows still 'pending' qualify — a paid confirmation must never steal an
    // already-available or already-allotted seat.
    const { data: updatedSeats, error: seatError } = await supabase
      .from('countries_portfolios')
      .update({
        status: 'allotted',
        pending_since: null
      })
      .eq('registration_id', registrationId)
      .eq('status', 'pending')
      .select('id, country_name, committee_id, committees(id, code, name)');

    if (seatError) {
      console.error("Error allotting seat in countries_portfolios:", seatError);
      return NextResponse.json({ error: "Failed to allot the reserved seat" }, { status: 500 });
    }

    const allottedRow = updatedSeats && updatedSeats.length > 0 ? updatedSeats[0] : null;

    // No pending seat promoted → the hold expired or was never created.
    // Do NOT mark the delegate confirmed with no seat; flag for manual resolution.
    if (!allottedRow && !reg.allotted_country) {
      console.error(`Verify: payment verified for ${registrationId} but no pending seat found to promote`);
      return NextResponse.json({
        error: "Your seat hold appears to have expired or was not created. Please contact the organizers — do NOT pay again.",
        needsManualReview: true
      }, { status: 409 });
    }

    // Determine allotted seat info
    const committeeInfo = allottedRow?.committees as any;
    const countryName = allottedRow?.country_name || reg.allotted_country;
    const committeeCode = committeeInfo?.code || "";
    const committeeName = committeeInfo?.name || "";

    // 4. Update 'registrations' row to 'confirmed' & 'paid'.
    // amount_paid is only ever written here (and in the webhook) — after a real payment.
    const confirmedFeeINR = getFeeAmountINR(reg.type as "individual" | "school");
    const { error: updateRegError } = await supabase
      .from('registrations')
      .update({
        status: 'confirmed',
        payment_status: 'paid',
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature: razorpay_signature || (isSimulated ? 'simulated' : null),
        amount_paid: reg.amount_paid ?? confirmedFeeINR,
        allotted_country: countryName,
        allotted_committee_id: allottedRow?.committee_id || reg.allotted_committee_id
      })
      .eq('id', registrationId);

    if (updateRegError) {
      console.error("Error updating registration status:", updateRegError);
      return NextResponse.json({ error: "Failed to confirm the registration" }, { status: 500 });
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
