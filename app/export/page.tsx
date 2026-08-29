import Image from "next/image";
import { createAdminClient } from "@/lib/supabase/server";
import { ArrowLeft, Download, FileSpreadsheet, CheckCircle2, Clock, Users, IndianRupee } from "lucide-react";
import Link from "next/link";
import { formatINR } from "@/lib/config/pricing";

export const dynamic = "force-dynamic";

export default async function ExportPage() {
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
      .reduce((sum, r) => sum + (r.amount_paid || 1299), 0);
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
              href="/api/export/registrations" 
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

          <div className="p-6 border border-[#D4AF37]/30 bg-[#071022] shadow-xl">
            <div className="flex items-center justify-between text-[#D4AF37] mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Total Revenue</span>
              <IndianRupee className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-gold-gradient font-bold">{formatINR(totalRevenue)}</div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="font-podium text-xl text-[#FFFDF5] uppercase tracking-wide">Recent Submissions</h2>
          <a
            href="/api/export/registrations"
            download
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-6 py-3 font-inter text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-md rounded-sm"
          >
            <Download className="w-4 h-4" /> Export All (.CSV)
          </a>
        </div>

        {/* Table View */}
        <div className="border border-[#D4AF37]/30 bg-[#071022] overflow-x-auto shadow-2xl">
          <table className="w-full text-left font-inter text-xs">
            <thead>
              <tr className="border-b border-[#D4AF37]/30 bg-[#0A162F] text-[#D4AF37] uppercase tracking-widest text-[11px]">
                <th className="p-4">Delegate</th>
                <th className="p-4">Category</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Allotted Chamber</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Proof</th>
                <th className="p-4">Registered At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10">
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#94A3B8]">
                    No registrations recorded in database.
                  </td>
                </tr>
              ) : (
                registrations.map((r) => (
                  <tr key={r.id} className="hover:bg-[#0A162F]/60 transition-colors">
                    <td className="p-4">
                      <div className="font-semibold text-[#FFFDF5]">{r.delegate_name}</div>
                      {r.school_name && <div className="text-[10px] text-[#D4AF37]">{r.school_name}</div>}
                    </td>
                    <td className="p-4 capitalize text-[#CBD5E1]">
                      {r.type}
                    </td>
                    <td className="p-4 text-[#94A3B8]">
                      <div>{r.email}</div>
                      <div>{r.phone}</div>
                    </td>
                    <td className="p-4">
                      {r.allotted_country ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#040814] text-[#F6E5A6] border border-[#D4AF37]/40 font-semibold text-[10px] uppercase font-podium">
                          {r.allotted_committee?.code}: {r.allotted_country}
                        </span>
                      ) : (
                        <span className="text-[#94A3B8]/60">Unallotted</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        r.payment_status === 'paid' 
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500' 
                          : 'bg-amber-950 text-amber-300 border border-amber-500'
                      }`}>
                        {r.payment_status}
                      </span>
                    </td>
                    <td className="p-4">
                      {r.payment_screenshot_url ? (
                        <a 
                          href={r.payment_screenshot_url} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-[#D4AF37] hover:underline inline-flex items-center gap-1 text-[11px]"
                        >
                          View Receipt ↗
                        </a>
                      ) : (
                        <span className="text-[#94A3B8]/40 text-[11px]">No upload</span>
                      )}
                    </td>
                    <td className="p-4 text-[#94A3B8] text-[11px]">
                      {r.created_at ? new Date(r.created_at).toLocaleDateString("en-IN") : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
