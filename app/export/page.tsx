import Image from "next/image";
import { createAdminClient } from "@/lib/supabase/server";
import { ArrowLeft, Download, CheckCircle2, Clock, Users, IndianRupee, ShieldAlert, Lock } from "lucide-react";
import Link from "next/link";
import { formatINR } from "@/lib/config/pricing";

export const dynamic = "force-dynamic";

export default async function ExportPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const expectedToken = process.env.EXPORT_ADMIN_TOKEN;

  // Gate the export page: only authorized organizers with a valid token can view full delegate PII
  const isAuthorized = !!(expectedToken && token === expectedToken);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#040814] text-[#E2E8F0] flex items-center justify-center px-6 py-12">
        <div className="max-w-md w-full border border-[#D4AF37]/30 bg-[#071022] p-8 text-center shadow-2xl">
          <div className="w-12 h-12 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4 text-[#D4AF37]">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-podium text-2xl text-gold-gradient uppercase tracking-wide mb-2">
            Organizer Authentication Required
          </h1>
          <p className="font-inter text-xs text-[#94A3B8] mb-6 leading-relaxed">
            This registry contains confidential delegate personal data and financial records. Please access this page using the designated Secretariat access token.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:text-[#FFFDF5] uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Conclave Home
          </Link>
        </div>
      </div>
    );
  }

  const supabase = await createAdminClient();

  let registrations: any[] = [];
  let totalRevenue = 0;
  let paidCount = 0;
  let pendingCount = 0;

  if (supabase) {
    const { data } = await supabase
      .from("registrations")
      .select(`
        id, delegate_name, type, email, phone, school_name, status, payment_status,
        amount_paid, allotted_country, created_at, payment_screenshot_url,
        allotted_committee:committees!allotted_committee_id(code)
      `)
      .order("created_at", { ascending: false });

    registrations = data || [];
    paidCount = registrations.filter(r => r.payment_status === 'paid').length;
    pendingCount = registrations.filter(r => r.payment_status === 'pending' || r.payment_status === 'awaiting_manual_confirmation').length;
    totalRevenue = registrations
      .filter(r => r.payment_status === 'paid')
      .reduce((sum, r) => sum + (r.amount_paid ?? 0), 0);
  }

  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Nav */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 border-b border-[#D4AF37]/20 pb-4">
          <Link href="/" className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-[#D4AF37] transition-colors font-inter text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" /> Back to Conclave Home
          </Link>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Link 
              href={`/api/export/registrations?token=${encodeURIComponent(token || "")}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-5 py-2.5 font-inter text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-md rounded-sm text-center"
            >
              <Download className="w-4 h-4" /> Download Excel (.CSV)
            </Link>
          </div>
        </div>

        {/* Header */}
        <div className="mb-12 border-b border-[#D4AF37]/20 pb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative w-8 h-8 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              <Image
                src="/media/logo.png"
                alt="Bharat Diplomacy Conclave Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="font-inter text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Live Secretariat Registry & Audit</span>
          </div>
          <h1 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide mb-3">
            Registration & Payment Records
          </h1>
          <p className="font-inter text-sm text-[#94A3B8] max-w-2xl leading-relaxed">
            Live database registry of all delegate submissions, verified allotments across NPA, GSC, SWR, and Razorpay transactions for Bharat Diplomacy Conclave 2026.
          </p>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          <div className="p-6 border border-[#D4AF37]/30 bg-[#071022] shadow-xl">
            <div className="flex items-center justify-between text-[#D4AF37] mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Total Submissions</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-[#FFFDF5] font-bold">{registrations.length}</div>
          </div>

          <div className="p-6 border border-emerald-500/40 bg-[#071022] shadow-xl">
            <div className="flex items-center justify-between text-emerald-400 mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Paid & Confirmed</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-emerald-400 font-bold">{paidCount}</div>
          </div>

          <div className="p-6 border border-amber-500/40 bg-[#071022] shadow-xl">
            <div className="flex items-center justify-between text-amber-400 mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Pending Confirmation</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-amber-400 font-bold">{pendingCount}</div>
          </div>

          <div className="p-6 border border-[#D4AF37]/40 bg-[#071022] shadow-xl">
            <div className="flex items-center justify-between text-[#D4AF37] mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Total Revenue</span>
              <IndianRupee className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-gold-gradient font-bold">{formatINR(totalRevenue)}</div>
          </div>
        </div>

        {/* Registrations Table */}
        <div className="border border-[#D4AF37]/20 bg-[#071022] overflow-x-auto shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-[#D4AF37]/20 bg-[#0A162F]/80 text-[#D4AF37] font-inter text-xs tracking-wider uppercase">
                <th className="p-4">Delegate Details</th>
                <th className="p-4">Chamber & Portfolio</th>
                <th className="p-4">Institution</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Proof</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10 font-inter text-xs">
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#94A3B8]">
                    No registrations found in the database.
                  </td>
                </tr>
              ) : (
                registrations.map((r) => {
                  const commCode = r.allotted_committee?.code || "-";
                  const country = r.allotted_country || "Unassigned";

                  return (
                    <tr key={r.id} className="hover:bg-[#0A162F]/40 transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-[#FFFDF5] text-sm">{r.delegate_name}</div>
                        <div className="text-[#94A3B8] text-[11px]">{r.email} • {r.phone}</div>
                        <div className="text-[10px] text-[#D4AF37]/70 uppercase tracking-widest mt-0.5">{r.type} pass</div>
                      </td>
                      <td className="p-4">
                        <div className="text-[#FFFDF5] font-medium">{country}</div>
                        <div className="text-[#D4AF37] text-[11px] font-semibold">{commCode}</div>
                      </td>
                      <td className="p-4 text-[#94A3B8]">
                        {r.school_name || "Independent Scholar"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider border ${
                          r.payment_status === 'paid' ? 'border-emerald-500/60 text-emerald-300 bg-emerald-950/60' :
                          r.payment_status === 'pending' ? 'border-amber-500/60 text-amber-300 bg-amber-950/60' :
                          'border-blue-500/60 text-blue-300 bg-blue-950/60'
                        }`}>
                          {r.payment_status}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-[#FFFDF5]">
                        {r.amount_paid ? formatINR(r.amount_paid) : (r.payment_status === 'paid' ? '₹1,299' : '-')}
                      </td>
                      <td className="p-4">
                        {r.payment_screenshot_url ? (
                          <a 
                            href={r.payment_screenshot_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                          >
                            View Proof
                          </a>
                        ) : (
                          <span className="text-[#94A3B8]/60">None</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
