import Link from "next/link";
import { ArrowLeft, Scale, CheckSquare, Award, AlertCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Nav */}
        <div className="flex justify-between items-center mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors font-inter text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <ThemeToggle />
        </div>

        {/* Header */}
        <div className="border-b border-slate-200 dark:border-white/10 pb-8 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white/80 font-inter text-xs uppercase tracking-widest mb-4">
            <Scale className="w-3.5 h-3.5" /> Conference Regulations & Policy
          </div>
          <h1 className="font-podium text-4xl sm:text-5xl uppercase tracking-tight mb-3">
            Terms & Conditions
          </h1>
          <p className="font-inter text-sm text-slate-600 dark:text-white/60">
            KPS Model United Nations Conference 2026 • Delegate Agreement & Guidelines
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 font-inter text-sm text-slate-700 dark:text-white/80 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4" /> 1. Registration & Portfolio Allocation
            </h2>
            <p>
              By registering for KPSMUN 2026:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 dark:text-white/70">
              <li>Country and committee preferences submitted during registration are considered on a first-come, first-served basis following successful payment verification.</li>
              <li>The Secretariat reserves the right to make final portfolio allocations based on committee balance and delegate experience.</li>
              <li>A held seat is temporarily reserved for up to 48 hours pending fee completion. Unconfirmed holds automatically revert to available status.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <Scale className="w-4 h-4" /> 2. Delegate Code of Conduct
            </h2>
            <p>
              All delegates, faculty advisors, and observers are expected to uphold the highest diplomatic standards:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 dark:text-white/70">
              <li>Diplomatic decorum and formal parliamentary language must be observed across all committee sessions.</li>
              <li>Harassment, discrimination, foul language, or disruptive behavior will lead to immediate disqualification without refund.</li>
              <li>Plagiarism of working papers, draft resolutions, or position papers is strictly prohibited.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> 3. Fee Policy & Cancellations
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 dark:text-white/70">
              <li>Registration fees cover delegate kit, meals, refreshments, study materials, and certification.</li>
              <li>Due to pre-booked logistical arrangements and materials printing, registration fees are strictly <strong>non-refundable</strong> once a seat allotment is confirmed.</li>
              <li>In the event of medical emergency or unforeseen institutional conflicts, delegate substitution requests may be considered with 7 days prior written notice.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4" /> 4. Awards & Certification
            </h2>
            <p>
              To be eligible for participation certificates and awards (Best Delegate, High Commendation, Special Mention), delegates must maintain at least 80% attendance across all formal and informal committee sessions over the conference duration.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
