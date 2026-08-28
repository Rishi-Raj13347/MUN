/**
 * Bharat Diplomacy Conclave 2026 - Registration Pricing Configuration
 * 
 * Fees can be modified here or overridden via environment variables:
 * - NEXT_PUBLIC_INDIVIDUAL_FEE_INR (default: 1500)
 * - NEXT_PUBLIC_SCHOOL_FEE_INR (default: 1200)
 */

export const PRICING_CONFIG = {
  currency: "INR",
  individualDelegateFeeINR: parseInt(process.env.NEXT_PUBLIC_INDIVIDUAL_FEE_INR || "1500", 10),
  schoolDelegateFeeINR: parseInt(process.env.NEXT_PUBLIC_SCHOOL_FEE_INR || "1200", 10),
};

/**
 * Get registration fee in INR based on registration type
 */
export function getFeeAmountINR(type: "individual" | "school"): number {
  return type === "school" 
    ? PRICING_CONFIG.schoolDelegateFeeINR 
    : PRICING_CONFIG.individualDelegateFeeINR;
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
