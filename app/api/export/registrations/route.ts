import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

function escapeCSV(val: any): string {
  if (val === null || val === undefined) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
}

export async function GET(req: Request) {
  // Organizer-only endpoint: this CSV contains full delegate PII + payment data.
  // Auth is a shared organizer token (EXPORT_ADMIN_TOKEN env) passed either as
  // `Authorization: Bearer <token>` or `?token=` (for browser downloads).
  // Fails closed: if the token isn't configured, the export is unavailable.
  const expectedToken = process.env.EXPORT_ADMIN_TOKEN;
  const authHeader = req.headers.get("authorization") || "";
  const urlToken = new URL(req.url).searchParams.get("token") || "";
  const providedToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : urlToken;

  if (!expectedToken || providedToken !== expectedToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = await createAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database connection unavailable" }, { status: 503 });
    }

    // Fetch all registrations with committee lookups
    const { data: registrations, error } = await supabase
      .from("registrations")
      .select(`
        *,
        allotted_committee:committees!allotted_committee_id(code, name),
        pref1_committee:committees!committee_pref_1(code, name),
        pref2_committee:committees!committee_pref_2(code, name),
        pref3_committee:committees!committee_pref_3(code, name)
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Export Query Error:", error);
      return NextResponse.json({ error: "Failed to fetch registration data" }, { status: 500 });
    }

    // Define CSV Columns
    const headers = [
      "Registration ID",
      "Delegate Name",
      "Registration Type",
      "School Name",
      "Email Address",
      "Phone Number",
      "Prior MUNs Attended",
      "Awards & Recognitions",
      "Pref 1 Committee",
      "Pref 1 Country",
      "Pref 2 Committee",
      "Pref 2 Country",
      "Pref 3 Committee",
      "Pref 3 Country",
      "Allotted Committee",
      "Allotted Country",
      "Registration Status",
      "Payment Status",
      "Amount Paid (INR)",
      "Razorpay Order ID",
      "Razorpay Payment ID",
      "Payment Screenshot URL",
      "Registration Date & Time",
    ];

    const rows = (registrations || []).map((r: any) => {
      const allottedComm = r.allotted_committee?.code || "";
      const p1Comm = r.pref1_committee?.code || "";
      const p2Comm = r.pref2_committee?.code || "";
      const p3Comm = r.pref3_committee?.code || "";

      return [
        escapeCSV(r.id),
        escapeCSV(r.delegate_name),
        escapeCSV(r.type?.toUpperCase()),
        escapeCSV(r.school_name || "N/A"),
        escapeCSV(r.email),
        escapeCSV(r.phone),
        escapeCSV(r.prior_conferences_count ?? 0),
        escapeCSV(r.awards_summary || "None"),
        escapeCSV(p1Comm),
        escapeCSV(r.country_pref_1 || ""),
        escapeCSV(p2Comm),
        escapeCSV(r.country_pref_2 || ""),
        escapeCSV(p3Comm),
        escapeCSV(r.country_pref_3 || ""),
        escapeCSV(allottedComm),
        escapeCSV(r.allotted_country || ""),
        escapeCSV(r.status),
        escapeCSV(r.payment_status),
        escapeCSV(r.amount_paid ?? ""),
        escapeCSV(r.razorpay_order_id || ""),
        escapeCSV(r.razorpay_payment_id || ""),
        escapeCSV(r.payment_screenshot_url || ""),
        escapeCSV(r.created_at ? new Date(r.created_at).toLocaleString("en-IN") : ""),
      ].join(",");
    });

    // UTF-8 BOM for flawless Excel compatibility
    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");

    const dateStr = new Date().toISOString().split("T")[0];
    const filename = `bharat_diplomacy_conclave_registrations_${dateStr}.csv`;

    return new Response(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (err: any) {
    console.error("CSV Export error:", err);
    return NextResponse.json({ error: "Failed to generate CSV export" }, { status: 500 });
  }
}
