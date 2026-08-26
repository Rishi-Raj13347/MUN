import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { getFeeAmountINR } from "@/lib/config/pricing";

export async function POST(req: Request) {
  try {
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

    // Lookup Committee IDs from DB
    const { data: committees, error: commError } = await supabase.from('committees').select('id, code, name');
    if (commError || !committees) throw new Error("Failed to load committees");

    const getCommId = (val?: string) => {
      if (!val) return null;
      // Match by ID or by Code
      const found = committees.find(c => c.id === val || c.code.toLowerCase() === val.toLowerCase());
      return found ? found.id : null;
    };

    const comm1 = getCommId(p1?.committee);
    const comm2 = getCommId(p2?.committee);
    const comm3 = getCommId(p3?.committee);

    // 1. Insert Registration Row
    const { data: reg, error: regError } = await supabase.from('registrations').insert({
      type,
      delegate_name,
      email,
      phone,
      school_name: school_name || null,
      prior_conferences_count: prior_conferences_count || 0,
      awards_summary: awards_summary || null,
      committee_pref_1: comm1,
      country_pref_1: p1?.country || null,
      committee_pref_2: comm2,
      country_pref_2: p2?.country || null,
      committee_pref_3: comm3,
      country_pref_3: p3?.country || null,
      status: 'submitted',
      payment_status: 'pending'
    }).select('id').single();

    if (regError || !reg) {
      console.error("Reg Insert Error:", regError);
      throw new Error("Failed to save registration");
    }

    const registrationId = reg.id;

    // 2. Try to lock one of the preferences (in order)
    const rawPrefs = [
      { commId: comm1, country: p1?.country },
      { commId: comm2, country: p2?.country },
      { commId: comm3, country: p3?.country },
    ].filter(p => p.commId && p.country);

    let locked = false;
    let lockedCommId: string | null = null;
    let lockedCountryName: string | null = null;

    for (const p of rawPrefs) {
      // Optimistic lock: update only if status is 'available'.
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
        break; // Stop trying subsequent preferences
      } else if (lockError && lockError.code !== 'PGRST116') {
        throw lockError;
      }
    }

    // 3. Update registration with status & allotted preferences if locked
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

    const feeAmountINR = getFeeAmountINR(type);
    const lockedCommitteeObj = committees.find(c => c.id === lockedCommId);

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
    console.error("Registration Error:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
