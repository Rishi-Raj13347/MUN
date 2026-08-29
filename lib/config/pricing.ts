/**
 * Bharat Diplomacy Conclave 2026 - Registration Pricing Configuration
 * 
 * Single uniform Delegate Access Fee: ₹1,299
 * Can be overridden via NEXT_PUBLIC_DELEGATE_FEE_INR
 */

export const PRICING_CONFIG = {
  currency: "INR",
  delegateFeeINR: parseInt(process.env.NEXT_PUBLIC_DELEGATE_FEE_INR || "1299", 10),
};

/**
 * Get standard delegate registration fee in INR
 */
export function getFeeAmountINR(_type?: string): number {
  return PRICING_CONFIG.delegateFeeINR;
}

/**
 * Convert INR to smallest currency unit (paise) for Razorpay
 */
export function toPaise(amountINR: number): number {
  return Math.round(amountINR * 100);
}

/**
 * Format INR with symbol and thousand separators
 */
export function formatINR(amountINR: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amountINR);
}
