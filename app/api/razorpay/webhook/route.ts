import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { verifyWebhookSignature } from "@/lib/razorpay";
import { getFeeAmountINR } from "@/lib/config/pricing";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    // Fail closed: never process webhooks without signature verification.
    if (!webhookSecret) {
      console.error("RAZORPAY_WEBHOOK_SECRET is not configured — refusing to process webhook.");
      return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
    }

    const isValid = verifyWebhookSignature({
      rawBody,
      signature,
      secret: webhookSecret,
    });

    if (!isValid) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;

    // Handle payment.captured or order.paid.
    // NOTE: for order.paid, Razorpay sends the entity under payload.order, not payload.payment.
    if (event === "payment.captured" || event === "order.paid") {
      const entity = payload.payload?.payment?.entity || payload.payload?.order?.entity;
      const orderId = entity?.order_id || entity?.id;
      const paymentId = payload.payload?.payment?.entity?.id || null;
      const registrationId = entity?.notes?.registration_id;

      if (registrationId || orderId) {
        const supabase = await createAdminClient();
        if (!supabase) {
          // Return 5xx so Razorpay retries instead of treating this as delivered
          console.error("Webhook: Supabase admin client unavailable");
          return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
        }

        // Find matching registration
        let query = supabase.from("registrations").select("id, status, payment_status, type");
        if (registrationId) {
          query = query.eq("id", registrationId);
        } else {
          query = query.eq("razorpay_order_id", orderId);
        }

        const { data: reg, error: lookupError } = await query.maybeSingle();

        if (lookupError) {
          console.error("Webhook: registration lookup failed:", lookupError);
          return NextResponse.json({ error: "Lookup failed" }, { status: 500 });
        }

        if (!reg) {
          console.error(`Webhook: no registration found (registrationId=${registrationId}, orderId=${orderId})`);
          return NextResponse.json({ error: "Registration not found" }, { status: 404 });
        }

        if (reg.payment_status !== "paid") {
          // Idempotency: refuse to reuse a payment ID already attached to another registration
          if (paymentId) {
            const { data: existing } = await supabase
              .from("registrations")
              .select("id")
              .eq("razorpay_payment_id", paymentId)
              .neq("id", reg.id)
              .limit(1);
            if (existing && existing.length > 0) {
              console.error(`Webhook: payment ${paymentId} already used by another registration — refusing`);
              return NextResponse.json({ error: "Payment already processed" }, { status: 409 });
            }
          }

          // Update registration
          const { error: regUpdateError } = await supabase
            .from("registrations")
            .update({
              status: "confirmed",
              payment_status: "paid",
              razorpay_payment_id: paymentId,
              amount_paid: getFeeAmountINR(reg.type as "individual" | "school"),
            })
            .eq("id", reg.id);

          if (regUpdateError) {
            console.error("Webhook: registration update failed:", regUpdateError);
            return NextResponse.json({ error: "Update failed" }, { status: 500 });
          }

          // Promote seat hold to allotted
          const { error: seatError } = await supabase
            .from("countries_portfolios")
            .update({
              status: "allotted",
              pending_since: null,
            })
            .eq("registration_id", reg.id);

          if (seatError) {
            console.error("Webhook: seat promotion failed:", seatError);
            return NextResponse.json({ error: "Seat promotion failed" }, { status: 500 });
          }

          console.log(`Webhook successfully processed and confirmed registration ${reg.id}`);
        }
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (err: any) {
    console.error("Webhook processing error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
