import { createAdminClient } from "@/lib/supabase/server";
import { ArrowLeft, Download, FileSpreadsheet, CheckCircle2, Clock, Users, IndianRupee } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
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
      .reduce((sum, r) => sum + (r.amount_paid || (r.type === 'school' ? 1200 : 1500)), 0);
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Nav */}
        <div className="flex justify-between items-center mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors font-inter text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-4">
            <Link 
              href="/api/export/registrations" 
              className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-5 py-2.5 font-inter text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" /> Download Excel (.CSV)
            </Link>
            <ThemeToggle />
          </div>
        </div>

        {/* Header */}
        <div className="mb-12 border-b border-slate-200 dark:border-white/10 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <FileSpreadsheet className="w-6 h-6 text-slate-900 dark:text-white" />
            <span className="font-inter text-xs uppercase tracking-widest text-slate-500 dark:text-white/60">Live Database Export & Audit</span>
          </div>
          <h1 className="font-podium text-4xl sm:text-5xl text-slate-900 dark:text-white uppercase mb-3">
            Registration & Payment Records
          </h1>
          <p className="font-inter text-sm text-slate-600 dark:text-white/60 max-w-2xl">
            Live database registry of all delegate submissions, Razorpay payment receipts, and allotted committee portfolios. Exportable directly to Microsoft Excel, Google Sheets, or Apple Numbers.
          </p>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          <div className="p-6 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
            <div className="flex items-center justify-between text-slate-500 dark:text-white/60 mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Total Submissions</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-slate-900 dark:text-white">{registrations.length}</div>
          </div>

          <div className="p-6 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
            <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Paid & Confirmed</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-slate-900 dark:text-white">{paidCount}</div>
          </div>

          <div className="p-6 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
            <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Pending Payment</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-slate-900 dark:text-white">{pendingCount}</div>
          </div>

          <div className="p-6 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
            <div className="flex items-center justify-between text-slate-500 dark:text-white/60 mb-2">
              <span className="font-inter text-xs uppercase tracking-wider">Total Revenue</span>
              <IndianRupee className="w-4 h-4" />
            </div>
            <div className="font-podium text-3xl text-slate-900 dark:text-white">{formatINR(totalRevenue)}</div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="font-podium text-xl text-slate-900 dark:text-white uppercase">Recent Registrations</h2>
          <a
            href="/api/export/registrations"
            download
            className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 font-inter text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-md"
          >
            <Download className="w-4 h-4" /> Export All to Excel (.CSV)
          </a>
        </div>

        {/* Table View */}
        <div className="border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 overflow-x-auto">
          <table className="w-full text-left font-inter text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-black/50 text-slate-500 dark:text-white/60 uppercase tracking-widest text-[11px]">
                <th className="p-4">Delegate</th>
                <th className="p-4">Type</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Allotted Seat</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Proof Screenshot</th>
                <th className="p-4">Registered At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500 dark:text-white/50">
                    No registrations found in the database yet.
                  </td>
                </tr>
              ) : (
                registrations.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{r.delegate_name}</div>
                      {r.school_name && <div className="text-[10px] text-slate-500 dark:text-white/50">{r.school_name}</div>}
                    </td>
                    <td className="p-4 capitalize text-slate-700 dark:text-white/70">
                      {r.type}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-white/60">
                      <div>{r.email}</div>
                      <div>{r.phone}</div>
                    </td>
                    <td className="p-4">
                      {r.allotted_country ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black dark:bg-white text-white dark:text-black font-semibold text-[10px] uppercase">
                          {r.allotted_committee?.code}: {r.allotted_country}
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-white/40">Unallotted</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        r.payment_status === 'paid' 
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' 
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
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
                          className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 text-[11px]"
                        >
                          View Proof ↗
                        </a>
                      ) : (
                        <span className="text-slate-400 dark:text-white/30 text-[11px]">No upload</span>
                      )}
                    </td>
                    <td className="p-4 text-slate-500 dark:text-white/50 text-[11px]">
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
