/**
 * Lightweight, privacy-first event & web-vitals tracking.
 * Zero cookies, zero third-party advertising scripts.
 */

type EventName =
  | "page_view"
  | "registration_start"
  | "registration_step"
  | "checkout_opened"
  | "payment_success"
  | "payment_failed"
  | "proof_uploaded"
  | "guides_accessed"
  | "matrix_filtered"
  | "excel_exported";

export function trackEvent(eventName: EventName, properties?: Record<string, any>) {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    properties: properties || {},
    timestamp: new Date().toISOString(),
    url: window.location.pathname,
  };

  // Safe logging in dev or custom analytics beacon
  if (process.env.NODE_ENV !== "production") {
    console.log(`[Analytics Event: ${eventName}]`, payload);
  }

  // Send to custom analytics API if configured
  if (navigator.sendBeacon) {
    try {
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
    } catch {
      // Non-blocking fallback
    }
  }
}
