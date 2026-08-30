import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { getFeeAmountINR } from "@/lib/config/pricing";
import { committees as defaultCommitteesSeed } from "@/data/matrix-seed";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    // Rate limit: max 10 submissions per 10 minutes per IP
    const limiter = rateLimit(req, { limit: 10, windowMs: 10 * 60 * 1000 });
    if (!limiter.success) {
      return NextResponse.json(
        { error: "Too many registration requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { 
      type, delegate_name, email, phone, school_name, 
      prior_conferences_count, awards_summary, 
      committee_pref_1, country_pref_1,
      committee_pref_2, country_pref_2,
      committee_pref_3, country_pref_3,
      pref1, pref2, pref3 
    } = body;

    // Normalizing preferences
    const p1 = pref1 || { committee: committee_pref_1, country: country_pref_1 };
    const p2 = pref2 || { committee: committee_pref_2, country: country_pref_2 };
    const p3 = pref3 || { committee: committee_pref_3, country: country_pref_3 };

    // Server-side validation
    if (!delegate_name || !email || !phone) {
      return NextResponse.json({ error: "Missing required fields (Name, Email, or Phone)" }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }
    // Indian mobile numbers with optional country code / separators
    const phoneRegex = /^\+?[0-9\s\-()]{8,16}$/;
    if (typeof phone !== "string" || !phoneRegex.test(phone)) {
      return NextResponse.json({ error: "Invalid phone number format" }, { status: 400 });
    }
    // `type` drives pricing and DB constraints — validate before insert
    const normalizedType = type === "school" ? "school" : type === "individual" ? "individual" : null;
    if (!normalizedType) {
      return NextResponse.json({ error: "Invalid registration type" }, { status: 400 });
    }

    const supabase = await createAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database service is currently unreachable. Please check connection." }, { status: 503 });
    }

    // 1. Lookup or Auto-Seed Committees in DB
    let { data: committees, error: commError } = await supabase.from('committees').select('id, code, name');
    
    // If committees table is empty or missing data, auto-seed default committees
    if (!commError && (!committees || committees.length === 0)) {
      const seedRows = defaultCommitteesSeed.map((c, i) => ({
        code: c.code,
        name: c.name,
        agenda: c.agenda || 'Agenda to be announced',
        level: c.level || 'Intermediate',
        total_seats: 50,
        sort_order: i + 1,
      }));

      // upsert (ignore duplicates) so two concurrent cold-start requests can't
      // double-seed; relies on UNIQUE(code) in the schema (see supabase-schema.sql).
      const { error: seedError } = await supabase
        .from('committees')
        .upsert(seedRows, { onConflict: "code", ignoreDuplicates: true });

      // Re-select regardless of upsert outcome: if a concurrent request won the
      // seed race, ignoreDuplicates returns no rows for us — fetch the winners' rows.
      if (!seedError) {
        const { data: reloaded } = await supabase.from('committees').select('id, code, name');
        if (reloaded && reloaded.length > 0) {
          committees = reloaded;
        }
      }
    }

    // Fallback in-memory map if DB query failed completely
    const getCommId = (val?: string) => {
      if (!val) return null;
      if (!committees || committees.length === 0) return null;
      const found = committees.find(c => c.id === val || c.code?.toLowerCase() === val?.toLowerCase());
      return found ? found.id : null;
    };

    const comm1 = getCommId(p1?.committee);
    const comm2 = getCommId(p2?.committee);
    const comm3 = getCommId(p3?.committee);

    // 2. Insert Registration Row with safe fallback
    const registrationPayload: any = {
      type: normalizedType,
      delegate_name,
      email,
      phone,
      school_name: school_name || null,
      prior_conferences_count: prior_conferences_count || 0,
      awards_summary: awards_summary || null,
      country_pref_1: p1?.country || null,
      country_pref_2: p2?.country || null,
      country_pref_3: p3?.country || null,
      status: 'submitted',
      payment_status: 'pending'
    };

    if (comm1) registrationPayload.committee_pref_1 = comm1;
    if (comm2) registrationPayload.committee_pref_2 = comm2;
    if (comm3) registrationPayload.committee_pref_3 = comm3;

    const { data: reg, error: regError } = await supabase
      .from('registrations')
      .insert(registrationPayload)
      .select('id')
      .single();

    if (regError || !reg) {
      // Log the raw DB error server-side only — never echo internal details to clients
      console.error("Registration Insert Error:", regError);
      return NextResponse.json({
        error: "Failed to save registration. Please try again or contact the organizers."
      }, { status: 500 });
    }

    const registrationId = reg.id;

    // 3. Try to lock one of the preferences (in order)
    const rawPrefs = [
      { commId: comm1, country: p1?.country },
      { commId: comm2, country: p2?.country },
      { commId: comm3, country: p3?.country },
    ].filter(p => p.commId && p.country);

    let locked = false;
    let lockedCommId: string | null = null;
    let lockedCountryName: string | null = null;

    for (const p of rawPrefs) {
      try {
        const { data: lockResult, error: lockError } = await supabase
          .from('countries_portfolios')
          .update({
            status: 'pending',
            pending_since: new Date().toISOString(),
            registration_id: registrationId
          })
          .match({
            committee_id: p.commId,
            country_name: p.country,
            status: 'available'
          })
          .select('id')
          .single();

        if (!lockError && lockResult && lockResult.id) {
          locked = true;
          lockedCommId = p.commId!;
          lockedCountryName = p.country!;
          break;
        }
      } catch {
        // Continue to next preference if lock fails
      }
    }

    // 4. Update registration with status & allotted preferences if locked
    if (!locked) {
      await supabase.from('registrations').update({ 
        status: 'waitlisted' 
      }).match({ id: registrationId });
    } else {
      await supabase.from('registrations').update({ 
        status: 'submitted',
        allotted_committee_id: lockedCommId,
        allotted_country: lockedCountryName
      }).match({ id: registrationId });
    }

    const feeAmountINR = getFeeAmountINR();
    const lockedCommitteeObj = (committees || []).find(c => c.id === lockedCommId);

    return NextResponse.json({ 
      success: true, 
      waitlisted: !locked, 
      registrationId,
      feeAmountINR,
      lockedSeat: locked ? {
        committeeId: lockedCommId,
        committeeCode: lockedCommitteeObj?.code || "",
        committeeName: lockedCommitteeObj?.name || "",
        countryName: lockedCountryName
      } : null
    });

  } catch (err: any) {
    console.error("Registration Route Exception:", err);
    return NextResponse.json({
      error: "An unexpected error occurred during registration. Please try again."
    }, { status: 500 });
  }
}
