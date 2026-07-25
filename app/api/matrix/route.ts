import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 60; // Cache for 60 seconds at the edge if possible

export async function GET() {
  const supabase = await createClient();
  
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  // Fetch committees and countries_portfolios
  const { data: matrix, error } = await supabase
    .from("countries_portfolios")
    .select(`
      id,
      country_name,
      status,
      committee:committees (
        id,
        code,
        name
      )
    `)
    .order('country_name', { ascending: true });

  if (error) {
    console.error("Matrix fetch error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ matrix });
}
