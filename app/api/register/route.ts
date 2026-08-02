import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      type, delegate_name, email, phone, school_name, 
      prior_conferences_count, awards_summary, 
      pref1, pref2, pref3 
    } = body;

    // Basic server-side validation
    if (!delegate_name || !email || !phone || !type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const supabase = await createAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database connection failed" }, { status: 503 });
    }

    // Lookup Committee IDs from codes
    const { data: committees, error: commError } = await supabase.from('committees').select('id, code');
    if (commError || !committees) throw new Error("Failed to load committees");

    const getCommId = (code: string) => committees.find(c => c.code === code)?.id || null;

    // 1. Insert Registration Row
    const { data: reg, error: regError } = await supabase.from('registrations').insert({
      type,
      delegate_name,
      email,
      phone,
      school_name,
      prior_conferences_count,
      awards_summary,
      committee_pref_1: getCommId(pref1?.committee),
      country_pref_1: pref1?.country,
      committee_pref_2: getCommId(pref2?.committee),
      country_pref_2: pref2?.country,
      committee_pref_3: getCommId(pref3?.committee),
      country_pref_3: pref3?.country,
      status: 'submitted',
      payment_status: 'awaiting_manual_confirmation'
    }).select('id').single();

    if (regError || !reg) {
      console.error(regError);
      throw new Error("Failed to save registration");
    }

    const registrationId = reg.id;

    // 2. Try to lock one of the preferences (in order)
    const prefs = [pref1, pref2, pref3].filter(p => p && p.committee && p.country);
    let locked = false;

    for (const p of prefs) {
      const commId = getCommId(p.committee);
      if (!commId) continue;

      // Optimistic lock: update only if status is 'available'.
      // Using .single() forces an error (PGRST116) if 0 rows are updated, effectively treating it as already taken.
      const { data: lockResult, error: lockError } = await supabase
        .from('countries_portfolios')
        .update({
          status: 'pending',
          pending_since: new Date().toISOString(),
          registration_id: registrationId
        })
        .match({
          committee_id: commId,
          country_name: p.country,
          status: 'available'
        })
        .select('id')
        .single();

      // If lockResult has an id, we successfully locked it!
      if (!lockError && lockResult && lockResult.id) {
        locked = true;
        break; // Stop trying subsequent preferences
      } else if (lockError && lockError.code !== 'PGRST116') {
        // PGRST116 means exactly 0 rows matched (seat already taken or doesn't exist).
        // Any other error is a real database failure that shouldn't fall through.
        throw lockError;
      }
    }

    // 3. If none were locked, update registration to waitlisted
    if (!locked) {
      await supabase.from('registrations').update({ status: 'waitlisted' }).match({ id: registrationId });
    } else {
      await supabase.from('registrations').update({ status: 'confirmed' }).match({ id: registrationId });
    }

    return NextResponse.json({ success: true, waitlisted: !locked, registrationId });
  } catch (err: any) {
    console.error("Registration Error:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
