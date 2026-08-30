import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { formattedMatrix, rawPortfolios } from "@/data/matrix-seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createAdminClient();

    if (supabase) {
      // 1. Fetch live committees from DB
      const { data: dbCommittees } = await supabase
        .from("committees")
        .select("id, code, name");

      // 2. Fetch live portfolios from DB
      const { data: dbPortfolios, error: portError } = await supabase
        .from("countries_portfolios")
        .select(`
          id,
          country_name,
          status,
          committee_id,
          committee:committees!committee_id(id, code, name)
        `)
        .order("country_name", { ascending: true });

      // 3. If DB is empty, auto-seed portfolios from real reference list
      if (!portError && (!dbPortfolios || dbPortfolios.length === 0) && dbCommittees && dbCommittees.length > 0) {
        const commMap = new Map(dbCommittees.map(c => [c.code, c.id]));
        
        const seedRows: { committee_id: string; country_name: string; status: string }[] = [];
        for (const p of rawPortfolios) {
          const commId = commMap.get(p.committeeCode);
          if (commId) {
            seedRows.push({
              committee_id: commId,
              country_name: p.name,
              status: "available"
            });
          }
        }

        if (seedRows.length > 0) {
          // upsert (ignore duplicates) so two concurrent cold-start requests can't
          // double-seed; relies on UNIQUE(committee_id, country_name) in the schema.
          const { error: seedError } = await supabase
            .from("countries_portfolios")
            .upsert(seedRows, { onConflict: "committee_id,country_name", ignoreDuplicates: true });

          if (!seedError) {
            // Re-fetch seeded records
            const { data: freshPortfolios } = await supabase
              .from("countries_portfolios")
              .select(`
                id,
                country_name,
                status,
                committee_id,
                committee:committees!committee_id(id, code, name)
              `)
              .order("country_name", { ascending: true });

            if (freshPortfolios && freshPortfolios.length > 0) {
              return NextResponse.json({ data: freshPortfolios });
            }
          }
        }
      }

      // If live records exist in DB, return them
      if (!portError && dbPortfolios && dbPortfolios.length > 0) {
        return NextResponse.json({ data: dbPortfolios });
      }
    }

    // Fallback: Real Conclave matrix where all portfolios default to available
    return NextResponse.json({ data: formattedMatrix });
  } catch (err: any) {
    console.error("Matrix API Error:", err);
    return NextResponse.json({ data: formattedMatrix });
  }
}
