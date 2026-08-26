import Link from "next/link";
import { ArrowLeft, Shield, Lock, Eye, Database, FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function PrivacyPage() {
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
            <Shield className="w-3.5 h-3.5" /> Data Protection & Privacy Notice
          </div>
          <h1 className="font-podium text-4xl sm:text-5xl uppercase tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="font-inter text-sm text-slate-600 dark:text-white/60">
            Last Updated: August 2026 • Effective for KPS Model United Nations Conference 2026
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 font-inter text-sm text-slate-700 dark:text-white/80 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <Database className="w-4 h-4" /> 1. Information We Collect
            </h2>
            <p>
              When delegates or faculty advisors register for KPSMUN 2026, we collect only information strictly necessary for organizing committee sessions, allotment verification, and conference communications:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 dark:text-white/70">
              <li><strong>Personal Details:</strong> Full Name, Email Address, and Phone Number.</li>
              <li><strong>Academic Details:</strong> School / Educational Institution Name.</li>
              <li><strong>Conference Preferences:</strong> Ranked committee choices, portfolio preferences, prior MUN experience, and awards.</li>
              <li><strong>Transaction Data:</strong> Razorpay Order ID, Payment ID, payment timestamp, and delegate-uploaded receipt screenshots. We <em>never</em> collect, handle, or store debit/credit card numbers or banking passwords.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4" /> 2. How Your Information Is Used
            </h2>
            <p>
              Your data is used exclusively by the KPSMUN Secretariat and Executive Board for:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 dark:text-white/70">
              <li>Processing committee and country portfolio allocations.</li>
              <li>Issuing official allotment letters, participation certificates, and background study guides.</li>
              <li>Communicating schedule updates, committee room assignments, and conference guidelines.</li>
              <li>Verifying payment receipts and issuing conference entry badges.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <Eye className="w-4 h-4" /> 3. Data Protection & Zero Third-Party Sale
            </h2>
            <p>
              We adhere strictly to privacy principles and the Digital Personal Data Protection (DPDP) Act:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 dark:text-white/70">
              <li>We <strong>do not sell, rent, monetize, or trade</strong> your personal information with third-party advertisers or marketing agencies under any circumstances.</li>
              <li>All payment transactions are handled through certified PCI-DSS Level 1 compliant gateways (Razorpay).</li>
              <li>Database access is restricted via Row-Level Security (RLS) policies and encrypted database storage.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-podium text-xl uppercase text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4" /> 4. Data Retention & Delegate Rights
            </h2>
            <p>
              Delegate registration data is retained only for the duration of the conference and the subsequent certification cycle. You have the right to request access to your submitted data or request corrections by contacting the Secretariat at <span className="font-semibold text-slate-900 dark:text-white">mun@kpsraipur.com</span>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
