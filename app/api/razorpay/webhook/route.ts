import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { verifyWebhookSignature } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (webhookSecret) {
      const isValid = verifyWebhookSignature({
        rawBody,
        signature,
        secret: webhookSecret,
      });

      if (!isValid) {
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
      }
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;

    // Handle payment.captured or order.paid
    if (event === "payment.captured" || event === "order.paid") {
      const paymentEntity = payload.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id;
      const paymentId = paymentEntity?.id;
      const registrationId = paymentEntity?.notes?.registration_id;

      if (registrationId || orderId) {
        const supabase = await createAdminClient();
        if (supabase) {
          // Find matching registration
          let query = supabase.from("registrations").select("id, status, payment_status");
          if (registrationId) {
            query = query.eq("id", registrationId);
          } else if (orderId) {
            query = query.eq("razorpay_order_id", orderId);
          }

          const { data: reg } = await query.maybeSingle();

          if (reg && reg.payment_status !== "paid") {
            // Update registration
            await supabase
              .from("registrations")
              .update({
                status: "confirmed",
                payment_status: "paid",
                razorpay_payment_id: paymentId,
              })
              .eq("id", reg.id);

            // Promote seat hold to allotted
            await supabase
              .from("countries_portfolios")
              .update({
                status: "allotted",
                pending_since: null,
              })
              .eq("registration_id", reg.id);

            console.log(`Webhook successfully processed and confirmed registration ${reg.id}`);
          }
        }
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (err: any) {
    console.error("Webhook processing error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
