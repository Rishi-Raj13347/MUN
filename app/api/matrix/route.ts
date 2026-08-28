import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { formattedMatrix } from "@/data/matrix-seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (url && key) {
      const supabase = createSupabaseClient(url, key);
      const { data, error } = await supabase
        .from("countries_portfolios")
        .select(`
          id,
          country_name,
          status,
          committee_id,
          committee:committees!committee_id(id, code, name)
        `)
        .order("country_name", { ascending: true });

      if (!error && data && data.length > 0) {
        return NextResponse.json({ data });
      }
    }

    // Fallback to rich curated Conclave matrix seed (NPA, GSC, SWR, UNGA, AIPPM, IPC)
    return NextResponse.json({ data: formattedMatrix });
  } catch (err: any) {
    console.error("Matrix API Error:", err);
    return NextResponse.json({ data: formattedMatrix });
  }
}
