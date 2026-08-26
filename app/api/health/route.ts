import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const startTime = Date.now();
  let dbStatus = "unknown";
  let dbLatencyMs = 0;
  let dbError: string | null = null;

  try {
    const supabase = await createAdminClient();
    if (!supabase) {
      dbStatus = "unconfigured";
    } else {
      const dbStart = Date.now();
      const { error } = await supabase.from("committees").select("id").limit(1);
      dbLatencyMs = Date.now() - dbStart;

      if (error) {
        dbStatus = "error";
        dbError = error.message;
      } else {
        dbStatus = "healthy";
      }
    }
  } catch (err: any) {
    dbStatus = "unreachable";
    dbError = err.message;
  }

  const isRazorpayConfigured = !!(
    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );

  const mem = process.memoryUsage();
  const uptimeSeconds = Math.floor(process.uptime());

  const isHealthy = dbStatus === "healthy" || dbStatus === "unconfigured";

  return NextResponse.json(
    {
      status: isHealthy ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      uptimeSeconds,
      responseTimeMs: Date.now() - startTime,
      database: {
        status: dbStatus,
        latencyMs: dbLatencyMs,
        ...(dbError ? { error: dbError } : {}),
      },
      services: {
        razorpayConfigured: isRazorpayConfigured,
        supabaseConfigured: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
      },
      memory: {
        rssMb: Math.round(mem.rss / 1024 / 1024),
        heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
        heapTotalMb: Math.round(mem.heapTotal / 1024 / 1024),
      },
      environment: process.env.NODE_ENV || "development",
    },
    {
      status: isHealthy ? 200 : 503,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    }
  );
}
