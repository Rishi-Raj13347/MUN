import Razorpay from "razorpay";
import crypto from "crypto";

/**
 * Initializes and returns the server-side Razorpay SDK instance.
 */
export function getRazorpayInstance(): Razorpay | null {
  const key_id = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    console.warn("Razorpay API keys (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are missing.");
    return null;
  }

  return new Razorpay({
    key_id,
    key_secret,
  });
}

/**
 * Cryptographically verifies that a payment payload from Razorpay Checkout is authentic.
 * Generates HMAC-SHA256 of `order_id|payment_id` with RAZORPAY_KEY_SECRET.
 */
export function verifyPaymentSignature({
  order_id,
  payment_id,
  signature,
}: {
  order_id: string;
  payment_id: string;
  signature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    console.error("Cannot verify payment signature: RAZORPAY_KEY_SECRET is not configured.");
    return false;
  }

  const generatedSignature = crypto
    .createHmac("sha256", secret)
    .update(`${order_id}|${payment_id}`)
    .digest("hex");

  try {
    return crypto.timingSafeEqual(
      Buffer.from(generatedSignature),
      Buffer.from(signature)
    );
  } catch {
    return false;
  }
}

/**
 * Validates Razorpay Webhook request signature
 */
export function verifyWebhookSignature({
  rawBody,
  signature,
  secret,
}: {
  rawBody: string;
  signature: string;
  secret: string;
}): boolean {
  if (!secret || !signature || !rawBody) return false;

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  try {
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature),
      Buffer.from(signature)
    );
  } catch {
    return false;
  }
}
