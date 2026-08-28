import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Scale, CheckSquare, Award, AlertCircle, Shield } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Nav */}
        <div className="flex justify-between items-center mb-12 border-b border-[#D4AF37]/20 pb-4">
          <Link href="/" className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-[#D4AF37] transition-colors font-inter text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" /> Back to Conclave Home
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              <Image
                src="/media/logo.png"
                alt="Bharat Diplomacy Conclave Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="font-podium text-gold-gradient text-sm tracking-wider uppercase font-semibold">
              BHARAT DIPLOMACY CONCLAVE
            </span>
          </div>
        </div>

        {/* Header */}
        <div className="border-b border-[#D4AF37]/20 pb-8 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#071022] border border-[#D4AF37]/30 text-[#D4AF37] font-inter text-xs uppercase tracking-widest mb-4">
            <Scale className="w-3.5 h-3.5" /> Conclave Regulations & Delegate Accord
          </div>
          <h1 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide mb-3">
            Terms & Conditions
          </h1>
          <p className="font-inter text-xs sm:text-sm text-[#94A3B8]">
            Bharat Diplomacy Conclave 2026 • Delegate Agreement & Protocol Guidelines
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 font-inter text-sm text-[#CBD5E1] leading-relaxed">
          
          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#D4AF37]" /> 1. Registration & Portfolio Allocation
            </h2>
            <p>
              By registering for Bharat Diplomacy Conclave 2026:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#94A3B8]">
              <li>Chamber and portfolio preferences submitted during registration are allocated on a priority timestamp basis following successful payment verification.</li>
              <li>The Secretariat reserves the right to calibrate final allocations based on chamber balance, delegate experience, and portfolio prerequisites.</li>
              <li>A selected seat is temporarily reserved for up to 48 hours pending fee completion. Unconfirmed holds automatically revert to the open matrix.</li>
            </ul>
          </section>

          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#D4AF37]" /> 2. Delegate Code of Conduct
            </h2>
            <p>
              All delegates, advisors, and observers must uphold the highest standards of diplomatic decorum:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#94A3B8]">
              <li>Diplomatic decorum, respectful argumentation, and formal parliamentary language must be observed across all chamber sessions.</li>
              <li>Any form of discrimination, disruption, or personal insult will result in immediate disqualification from the Conclave.</li>
              <li>Plagiarism of working papers, draft resolutions, or position briefs is strictly prohibited.</li>
            </ul>
          </section>

          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#D4AF37]" /> 3. Fee Policy & Logistics
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[#94A3B8]">
              <li>Registration fees include official Conclave kit, delegate memorabilia, lunch, refreshments, study materials, and certification credentials.</li>
              <li>Due to venue reservation and materials procurement, delegate registration fees are strictly non-refundable once an allotment is confirmed.</li>
              <li>Institutional delegations may request delegate substitutions up to 7 days prior to conference commencement.</li>
            </ul>
          </section>

          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" /> 4. Awards & Executive Certification
            </h2>
            <p>
              To qualify for verified Position Certification Credentials and Conclave distinction awards (Best Statesman, High Commendation, Special Commendation), delegates must maintain at least 80% attendance across all formal chamber sessions.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
